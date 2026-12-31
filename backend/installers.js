import { createHash } from 'node:crypto';
import AdmZip from 'adm-zip';

const repository = 'DeepArnav1102/rusty';
const repoApi = `https://api.github.com/repos/${repository}`;
const api = `${repoApi}/actions`;
const platforms = {
  windows: ['rusty-windows-2022', /^Rusty-Setup-([\w.+-]+)-x64\.exe$/],
  linux: ['rusty-ubuntu-24.04', /^Rusty-Setup-([\w.+-]+)-amd64\.deb$/],
  arch: [null, /^rusty-setup-([\w.+-]+)-\d+-x86_64\.pkg\.tar\.zst$/],
  fedora: [null, /^rusty-setup-([\w.+-]+)-\d+\.x86_64\.rpm$/],
  macos: ['rusty-macos-15', /^Rusty-([\w.+-]+)-arm64\.pkg$/],
  'macos-intel': ['rusty-macos-15-intel', /^Rusty-([\w.+-]+)-x86_64\.pkg$/],
};
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

async function request(url, allowMissing = false) {
  const headers = {};
  if (process.env.GITHUB_TOKEN && url.startsWith(`${repoApi}/`)) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(60000) });
  if (allowMissing && response.status === 404) return null;
  if (!response.ok) throw new Error(`Installer source returned HTTP ${response.status}`);
  return response;
}

async function extract(runId, artifact, pattern, key) {
  if (!artifact || artifact.expired || !artifact.digest) {
    throw new Error(`Missing or expired ${key} artifact`);
  }
  const url = process.env.GITHUB_TOKEN
    ? `${api}/artifacts/${artifact.id}/zip`
    : `https://nightly.link/${repository}/actions/runs/${runId}/${artifact.name}.zip`;
  const bytes = Buffer.from(await (await request(url)).arrayBuffer());
  if (`sha256:${sha256(bytes)}` !== artifact.digest) throw new Error(`Invalid ${key} archive`);
  const zip = new AdmZip(bytes);
  const entry = zip.getEntries().find(e => pattern.test(e.entryName));
  if (!entry) throw new Error(`Missing ${key} installer`);
  const fileName = entry.entryName;
  const data = entry.getData();
  const digest = sha256(data);
  if (zip.readAsText(`${fileName}.sha256`).split(/\s+/)[0] !== digest) {
    throw new Error(`Invalid ${key} installer checksum`);
  }
  return [key, {
    data,
    info: {
      available: true, fileName, version: fileName.match(pattern)[1],
      sizeBytes: data.length, sha256: digest, url: `/download/${key}`,
    },
  }];
}

let cache;
let pending;
let nextCheck = 0;

async function refresh() {
  const response = await request(`${repoApi}/releases/latest`, true);
  if (response) {
    const release = await response.json();
    const version = release.tag_name.replace(/^v/, '');
    const files = new Map();
    for (const [key, [legacyArtifact, pattern]] of Object.entries(platforms)) {
      const asset = release.assets.find(a => a.name.match(pattern)?.[1] === version);
      if (!asset && !legacyArtifact) continue;
      if (!asset || !asset.size || !/^sha256:[a-f0-9]{64}$/.test(asset.digest)) {
        throw new Error(`Incomplete ${key} release asset for ${version}`);
      }
      files.set(key, {
        redirect: asset.browser_download_url,
        info: {
          available: true, fileName: asset.name, version, sizeBytes: asset.size,
          sha256: asset.digest.slice(7), url: `/download/${key}`,
        },
      });
    }
    return { id: release.id, files };
  }

  // Before the first release, retain only the previously verified build.
  // Never promote a new testing branch push to the public download page.
  if (cache) return cache;
  const id = 53018772850;
  const { artifacts } = await (await request(`${api}/runs/${id}/artifacts`)).json();
  const entries = await Promise.all(Object.entries(platforms).filter(([, [name]]) => name).map(([key, [name, pattern]]) =>
    extract(id, artifacts.find(a => a.name === name && !a.expired), pattern, key)
  ));
  return { id, files: new Map(entries) };
}

export async function installers() {
  if (!pending && Date.now() >= nextCheck) {
    pending = refresh().then(result => {
      cache = result;
      nextCheck = Date.now() + 10 * 60_000;
    }).catch(error => {
      console.error('Installer refresh failed:', error.message);
      nextCheck = Date.now() + 60_000;
    }).finally(() => { pending = undefined; });
  }
  await pending;
  return cache?.files;
}
