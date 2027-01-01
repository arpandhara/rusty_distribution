const REPO_URL = 'https://github.com/DeepArnav1102/rusty';
const TREE_BASE = `${REPO_URL}/tree/master`;
const BLOB_BASE = `${REPO_URL}/blob/master`;

export const FEATURE_PAGES = [
  {
    slug: 'version-control',
    path: '/features/version-control',
    num: '01',
    title: 'Version control',
    heroLines: ['Version', 'control'],
    pageTitle: 'Version Control — Rusty',
    shortDesc: 'init, status, add, commit, diff, log, blame.',
    summary:
      'Blobs, trees, commits, and refs stored under .rusty/ using SHA-256 content addressing and readable JSON manifests. Run rusty or its short alias rty from any repository.',
    sourceUrl: `${TREE_BASE}/src`,
    highlights: [
      { value: 'SHA-256', label: 'content-addressed object IDs' },
      { value: 'JSON', label: 'readable tree, commit & index manifests' },
      { value: '2', label: 'identical CLI binaries: rusty & rty' },
      { value: '4', label: 'diff algorithms (myers, patience, histogram, minimal)' },
    ],
    commandGroups: [
      {
        heading: 'Initialize & stage',
        desc: 'Create a repository, inspect working tree and index state, stage files or hunks, and clean untracked paths safely.',
        items: [
          {
            title: 'Initialize a repository',
            cmd: 'rusty init\nrusty init -b trunk project\nrusty init --bare store',
            note: 'Refuses to overwrite existing repository data. Bare stores omit the working tree and graph.',
          },
          {
            title: 'Inspect working tree & staging',
            cmd: 'rusty status\nrusty status -sb\nrusty status --ignored\nrusty status --json',
            note: 'Shows index and worktree columns separately, ahead/behind counts when tracking, and JSON output for scripts.',
          },
          {
            title: 'Stage files, directories, or individual hunks',
            cmd: 'rusty add src README.md\nrusty add -A\nrusty add -u\nrusty add -p src\nrusty add -nA',
            note: '-A covers all changes, -u skips untracked files, -p selects hunks interactively, and -n previews without writing.',
          },
          {
            title: 'Remove, move, clean & check ignore rules',
            cmd: 'rusty rm --cached <path>\nrusty mv old.txt new.txt\nrusty clean -n\nrusty check-ignore --stdin --non-matching --json',
            note: 'rm checks the whole selection before deleting; clean protects .rustyignore and .gitignore at every depth.',
          },
        ],
      },
      {
        heading: 'Commit, hash & configure',
        desc: 'Record commits with readable JSON manifests, optional GnuPG signatures, and layered local/global config.',
        items: [
          {
            title: 'Record or amend commits',
            cmd: 'rusty commit -m "Message"\nrusty commit -am "Update"\nrusty commit --amend --no-edit\nrusty commit --author "Ada <ada@example.org>" -m "Update"\nrusty commit -S -m "Release"',
            note: 'Without -m, opens RUSTY_EDITOR (falling back to GIT_EDITOR, VISUAL, or EDITOR). -S attaches a GnuPG signature.',
          },
          {
            title: 'Low-level content-addressed objects',
            cmd: 'rusty hash-object --hash-only file\nrusty hash-object --stdin --hash-only\nrusty hash-object -t tree tree.json\nrusty write-tree --prefix src/',
            note: '--hash-only works outside a repository. Typed objects validate Rusty JSON references before storage.',
          },
          {
            title: 'Repository & global configuration',
            cmd: 'rusty config user.name "Ada"\nrusty config --global user.name "Ada"\nrusty config --show-origin user.name\nrusty config --type=bool ignore.honor_gitignore true',
            note: 'Local .rusty/config overlays ~/.rustyconfig. Supports bool, int, path, and string validation.',
          },
        ],
      },
      {
        heading: 'History, diff, grep & blame',
        desc: 'Walk commits, filter by author/message/date/path, compare semantic or token diffs, search tracked text, and trace line authorship.',
        items: [
          {
            title: 'Inspect and filter commit history',
            cmd: 'rusty log\nrusty log --oneline -n 10\nrusty log main..topic\nrusty log --all --graph --oneline\nrusty log -n 20 --oneline --grep fix -- src',
            note: 'Supports --author, --grep, --since, --until, --json, and path filtering after --. Filters apply before -n.',
          },
          {
            title: 'Resolve revisions, reflog & inspect objects',
            cmd: 'rusty show HEAD\nrusty show v1:src/main.rs\nrusty rev-parse --short HEAD\nrusty rev-parse --show-toplevel\nrusty reflog',
            note: 'HEAD@{1} tracks the previous HEAD position, while main@{1} follows that branch’s own movement ledger.',
          },
          {
            title: 'Compare changes & search text',
            cmd: 'rusty diff\nrusty diff --cached\nrusty diff --semantic\nrusty diff --word-diff\nrusty grep -E -n "fn \\w+" src',
            note: 'diff shares its renderer with show and supports --exit-code, --quiet, --name-status, and --ext-diff.',
          },
          {
            title: 'Line authorship & regression bisect',
            cmd: 'rusty blame -L 10,25 <file>\nrusty blame -C <file>\nrusty blame --ignore-whitespace <file>\nrusty bisect start <bad> <good>',
            note: 'blame follows renames automatically; bisect supports good, bad, skip, run, log, replay, and reset.',
          },
        ],
      },
      {
        heading: 'Integrity & maintenance',
        desc: 'Verify object hashes, ref connectivity, and clean unreachable objects safely under the repository write lock.',
        items: [
          {
            title: 'Audit repository integrity',
            cmd: 'rusty fsck\nrusty fsck --strict\nrusty fsck --dangling\nrusty fsck --lost-found --json',
            note: 'Checks object hashes, refs, and graph connectivity. --strict rejects blank commit messages and emits remediation hints.',
          },
          {
            title: 'Garbage collect & prune unreachable objects',
            cmd: 'rusty gc --dry-run\nrusty prune -n --expire 30d\nrusty reflog expire --expire 90d --dry-run',
            note: 'Retention defaults to 14 days for gc/prune and 90 days for reflog expiry. Always verifies store integrity first.',
          },
        ],
      },
    ],
    codeCallouts: [
      {
        eyebrow: 'Anatomy',
        title: 'Inside .rusty/',
        desc: 'Authoritative history lives under .rusty/ as plain SHA-256 blobs and inspectable JSON manifests. Derived knowledge-graph state is isolated under .rusty/kg/.',
        label: '.rusty/ layout',
        code: `.rusty/
├── config                     # JSON: {"remotes": {...}, "kg": {...}, "ignore": {...}}
├── HEAD                       # "ref: refs/heads/main" or a raw commit hash
├── index                      # JSON staging map: path -> {blob_hash, executable?}
├── objects/
│   ├── blobs/                 # raw file bytes, named by SHA-256
│   ├── trees/                 # JSON directory catalogs, named by SHA-256
│   └── commits/               # JSON commit manifests, named by SHA-256
├── refs/
│   ├── heads/                 # local branches
│   └── remotes/<name>/        # remote-tracking branches
├── ledger/                    # operations.jsonl & refs.jsonl
└── kg/                        # (optional) manifest.json + graph.redb`,
      },
    ],
    workflow: {
      eyebrow: 'Quick walkthrough',
      title: 'Init, commit, inspect, verify',
      steps: [
        {
          title: 'Create a repository and stage files',
          desc: 'Initialize .rusty/ and stage your files into the SHA-256 object store and JSON index.',
          code: 'rusty init\nrusty add .\nrusty status -sb',
        },
        {
          title: 'Record your commit',
          desc: 'Write a JSON commit manifest pointing to the staged root tree.',
          code: 'rusty commit -m "Initial commit"',
        },
        {
          title: 'Inspect history and line changes',
          desc: 'Walk the commit graph, inspect semantic diffs, and verify repository integrity.',
          code: 'rusty log --all --graph --oneline\nrusty diff --semantic\nrusty fsck --strict',
        },
      ],
    },
    modules: [
      { name: 'src/repository.rs', url: `${BLOB_BASE}/src/repository.rs`, desc: 'Repo discovery & init' },
      { name: 'src/objects.rs', url: `${BLOB_BASE}/src/objects.rs`, desc: 'SHA-256 object store' },
      { name: 'src/index.rs', url: `${BLOB_BASE}/src/index.rs`, desc: 'JSON staging index' },
      { name: 'src/tree.rs', url: `${BLOB_BASE}/src/tree.rs`, desc: 'Directory tree catalogs' },
      { name: 'src/commit.rs', url: `${BLOB_BASE}/src/commit.rs`, desc: 'Commit manifests & GPG signing' },
      { name: 'src/add.rs', url: `${BLOB_BASE}/src/add.rs`, desc: 'Staging & interactive selection' },
      { name: 'src/status.rs', url: `${BLOB_BASE}/src/status.rs`, desc: 'Three-way status & JSON' },
      { name: 'src/log.rs', url: `${BLOB_BASE}/src/log.rs`, desc: 'History walk & filters' },
      { name: 'src/diff/', url: `${TREE_BASE}/src/diff`, desc: 'Diff IR, algorithms & semantic diff' },
      { name: 'src/blame.rs', url: `${BLOB_BASE}/src/blame.rs`, desc: 'Line attribution & copy tracing' },
      { name: 'src/grep.rs', url: `${BLOB_BASE}/src/grep.rs`, desc: 'Literal & regex text search' },
      { name: 'src/fsck.rs', url: `${BLOB_BASE}/src/fsck.rs`, desc: 'Integrity audit, gc & prune' },
    ],
  },
  {
    slug: 'branch-and-merge',
    path: '/features/branch-and-merge',
    num: '02',
    title: 'Branch and merge',
    heroLines: ['Branch and', 'merge'],
    pageTitle: 'Branch and Merge — Rusty',
    shortDesc: 'branches, merge, rebase, cherry-pick, stash and tags.',
    summary:
      'Atomic branch creation and switches, shared three-way text merging, merge-preserving and interactive rebase, cherry-pick/revert sequences, layered stashes, signed tags, and explicit three-lever reset recovery.',
    sourceUrl: `${TREE_BASE}/src`,
    highlights: [
      { value: '3-way', label: 'shared text merge across merge, rebase & replay' },
      { value: '3 levers', label: 'explicit reset (--move-ref, --index, --worktree)' },
      { value: 'GPG', label: 'signed & verifiable annotated tags' },
      { value: 'Atomic', label: 'undo journals & checksummed reset backups' },
    ],
    commandGroups: [
      {
        heading: 'Branches & switching',
        desc: 'Manage local and remote-tracking refs, switch cleanly while preserving unrelated edits, or restore individual paths.',
        items: [
          {
            title: 'Create, rename, list & delete branches',
            cmd: 'rusty branch\nrusty branch --show-current\nrusty branch topic\nrusty branch -m old new\nrusty branch -d topic\nrusty branch -D topic',
            note: '-d deletes only branches merged into HEAD; -D forces deletion of a non-current branch.',
          },
          {
            title: 'Switch, detach or start an orphan branch',
            cmd: 'rusty switch main\nrusty switch -c topic\nrusty switch --detach HEAD~1\nrusty switch --orphan fresh\nrusty switch -',
            note: 'switch -c and checkout -b publish the branch and HEAD in one transaction.',
          },
          {
            title: 'Upstream tracking & path restore',
            cmd: 'rusty branch -u origin/release\nrusty branch --show-upstream\nrusty restore --staged file\nrusty restore --ours file\nrusty checkout HEAD -- path/to/file',
            note: 'During merge or rebase, restore --ours / --theirs picks a conflict side without staging it.',
          },
        ],
      },
      {
        heading: 'Merging & conflicts',
        desc: 'Preview merges before writing, enforce fast-forwards, squash into a single parent, or abort cleanly without losing unrelated work.',
        items: [
          {
            title: 'Preview, fast-forward, no-ff, or squash',
            cmd: 'rusty merge --preview topic\nrusty merge --ff-only topic\nrusty merge --no-ff topic\nrusty merge --squash topic\nrusty merge --strategy ours topic',
            note: '--preview (--dry-run) lists affected paths and predicted conflicts without modifying files.',
          },
          {
            title: 'Semantic pre-check & abort',
            cmd: 'rusty merge --semantic-check strict topic\nrusty merge --allow-missing-graph topic\nrusty merge --abort',
            note: 'When built with knowledge-graph support, merge_precheck flags same-symbol, caller-impact, and deleted-symbol conflicts.',
          },
        ],
      },
      {
        heading: 'Rebase, cherry-pick & revert',
        desc: 'Rewrite linear or merge history safely with autostash, interactive plans, and conflict-resumable replay queues.',
        items: [
          {
            title: 'Rebase & interactive editing',
            cmd: 'rusty rebase main --dry-run\nrusty rebase --rebase-merges --autostash main\nrusty rebase -i HEAD~3\nrusty rebase --continue',
            note: 'Interactive plans support pick, reword, squash, fixup, and drop. Use --skip or --abort when paused on conflict.',
          },
          {
            title: 'Cherry-pick & revert ranges',
            cmd: 'rusty cherry-pick <first> <second>\nrusty cherry-pick -n main..topic\nrusty revert HEAD\nrusty revert -m 1 <merge>\nrusty revert --abort',
            note: 'Cherry-pick retains the original author across conflict stops; revert -m N selects the merge parent numbered from 1.',
          },
        ],
      },
      {
        heading: 'Stash, tags & reset recovery',
        desc: 'Save staged and working edits separately, sign release tags, and undo ref-moving resets from checksummed backups.',
        items: [
          {
            title: 'Layered stash operations',
            cmd: 'rusty stash\nrusty stash push -u --keep-index -m "draft"\nrusty stash push --staged\nrusty stash show -p\nrusty stash branch rescue "stash@{1}"',
            note: 'Tracks staged and working layers separately; -u saves non-ignored untracked files without touching ignore rules.',
          },
          {
            title: 'Lightweight, annotated & GPG-signed tags',
            cmd: 'rusty tag\nrusty tag v1 HEAD\nrusty tag -a v2 -m "Second release"\nrusty tag -s -m "Release" v3\nrusty tag -v v3\nrusty tag -l "release/*"',
            note: 'Annotated tags store target, message, tagger, timestamp, and optional armored detached GnuPG signature.',
          },
          {
            title: 'Explicit reset & recovery',
            cmd: 'rusty reset --mixed HEAD~1 --dry-run\nrusty recover reset --list\nrusty recover reset --dry-run\nrusty recover reset --operation <id> --hard --yes',
            note: 'Every ref-moving reset records a durable operation journal and checksummed backup under .rusty/operations/.',
          },
        ],
      },
    ],
    codeCallouts: [
      {
        eyebrow: 'Conflict markers',
        title: 'Resolving paused operations',
        desc: 'Merge, rebase, cherry-pick, and revert all exit with status 1 when paused for conflicts. Rusty checks staged content so unresolved markers cannot slip into a commit.',
        label: 'Resolution flow',
        code: `# 1. Inspect conflicted paths (marked UU in short status)
rusty status --short

# 2. Pick a side or edit manually, then stage the resolution
rusty restore --ours path/to/file
rusty add path/to/file

# 3. Finish or cancel the active operation
rusty commit                     # for a merge
rusty rebase --continue          # or cherry-pick / revert --continue
rusty merge --abort              # or rebase / cherry-pick / revert --abort`,
      },
    ],
    workflow: {
      eyebrow: 'Example',
      title: 'Branch, edit, merge, tag',
      steps: [
        {
          title: 'Create and switch to a feature branch',
          desc: 'Publish the branch ref and update HEAD atomically.',
          code: 'rusty switch -c feature/greeting',
        },
        {
          title: 'Commit changes and preview the merge',
          desc: 'Check affected paths and predicted conflicts before modifying main.',
          code: 'rusty add .\nrusty commit -m "Use a shorter greeting"\nrusty switch main\nrusty merge --preview feature/greeting',
        },
        {
          title: 'Merge and clean up the topic branch',
          desc: 'Apply the merge, delete the merged branch, and optionally tag the release.',
          code: 'rusty merge feature/greeting\nrusty branch -d feature/greeting\nrusty tag -a v0.1.0 -m "First release"',
        },
      ],
    },
    modules: [
      { name: 'src/branch.rs', url: `${BLOB_BASE}/src/branch.rs`, desc: 'Branch CRUD & upstream tracking' },
      { name: 'src/switch.rs', url: `${BLOB_BASE}/src/switch.rs`, desc: 'Atomic switch & orphan branches' },
      { name: 'src/checkout.rs', url: `${BLOB_BASE}/src/checkout.rs`, desc: 'Safe checkout & conflict sides' },
      { name: 'src/merge.rs', url: `${BLOB_BASE}/src/merge.rs`, desc: 'Three-way merge, ff-only & squash' },
      { name: 'src/merge/text.rs', url: `${BLOB_BASE}/src/merge/text.rs`, desc: 'Shared line-level text merger' },
      { name: 'src/rebase.rs', url: `${BLOB_BASE}/src/rebase.rs`, desc: 'Linear & merge-preserving rebase' },
      { name: 'src/rebase/interactive.rs', url: `${BLOB_BASE}/src/rebase/interactive.rs`, desc: 'Interactive sequence editor' },
      { name: 'src/cherry_pick.rs', url: `${BLOB_BASE}/src/cherry_pick.rs`, desc: 'Replay queue & skip/abort' },
      { name: 'src/revert.rs', url: `${BLOB_BASE}/src/revert.rs`, desc: 'Commit & merge-parent revert' },
      { name: 'src/stash.rs', url: `${BLOB_BASE}/src/stash.rs`, desc: 'Layered stashes & autostash' },
      { name: 'src/tag.rs', url: `${BLOB_BASE}/src/tag.rs`, desc: 'Lightweight, annotated & signed tags' },
      { name: 'src/reset/', url: `${TREE_BASE}/src/reset`, desc: 'Three-lever reset & recovery' },
    ],
  },
  {
    slug: 'sync',
    path: '/features/sync',
    num: '03',
    title: 'Sync',
    heroLines: ['Remote', 'sync'],
    pageTitle: 'Sync — Rusty',
    shortDesc: 'clone, fetch, pull and push with a compatible server.',
    summary:
      'Distributed synchronization over a documented JSON REST protocol using reqwest — with no external shell execution, verified SHA-256 object downloads, conditional ref compare-and-swap, and atomic tag transfer.',
    sourceUrl: `${BLOB_BASE}/src/README.md#remote-synchronization-protocol`,
    highlights: [
      { value: 'REST', label: 'JSON HTTP sync via reqwest (no shell calls)' },
      { value: '100', label: 'objects per chunk in batch check / store / get' },
      { value: 'CAS', label: 'optional ref-cas-v1 for --force-with-lease & --delete' },
      { value: '0600', label: 'owner-only credentials file permissions on Unix' },
    ],
    commandGroups: [
      {
        heading: 'Authentication & profiles',
        desc: 'Verify personal access tokens (PATs) online before storing them in ~/.rusty/credentials.json, or pass ephemeral environment credentials.',
        items: [
          {
            title: 'Log in, inspect session & log out',
            cmd: 'rusty login --server https://example.org --email alice@example.org\nrusty whoami --server https://example.org --json\nrusty logout --server https://example.org --account alice@example.org',
            note: 'Pipe a token via --token-stdin for automation. Non-loopback authentication requires HTTPS.',
          },
          {
            title: 'Temporary environment credentials',
            cmd: 'RUSTY_SERVER=https://example.org \\\nRUSTY_EMAIL=alice@example.org \\\nRUSTY_TOKEN=<pat> rusty push',
            note: 'Environment credentials take precedence for the matching origin and are never saved to disk.',
          },
        ],
      },
      {
        heading: 'Cloning repositories',
        desc: 'Clones stage inside a private sibling directory before atomic rename so retries never leave a half-written target.',
        items: [
          {
            title: 'Full, branch-specific, shallow & no-checkout clones',
            cmd: 'rusty clone https://example.org/repos/team/project\nrusty clone -b release/v1 --depth 2 --progress https://example.org/repos/team/project preview\nrusty clone --no-checkout https://example.org/repos/team/project archive',
            note: 'Default branch resolution: main, master, then sorted-first. Run rusty fetch to deepen a shallow clone.',
          },
        ],
      },
      {
        heading: 'Remotes & fetching',
        desc: 'Configure named remotes, fetch updates into tracking refs with recoverable transactions, and inspect cached remote branches offline.',
        items: [
          {
            title: 'Manage named remotes',
            cmd: 'rusty remote add team https://example.org/repos/team/project\nrusty remote -v\nrusty remote get-url team\nrusty remote set-url team https://example.org/repos/team/renamed\nrusty remote show team',
            note: 'rename and remove journal config, navigation, and tracking refs together while keeping local branches intact.',
          },
          {
            title: 'Fetch branches, prune stale refs & fetch tags',
            cmd: 'rusty fetch team release/v1 --progress\nrusty fetch --all --dry-run\nrusty fetch team --tags\nrusty config fetch.prune false',
            note: 'Full fetches prune stale branches by default and download commits → trees → blobs level by level.',
          },
        ],
      },
      {
        heading: 'Pulling & pushing',
        desc: 'Integrate upstream changes with merge or rebase, preview actions safely, and push with optional compare-and-swap guards.',
        items: [
          {
            title: 'Pull changes with preview, ff-only, or rebase',
            cmd: 'rusty pull --preview team release/v1\nrusty pull --ff-only team release/v1\nrusty pull --rebase --autostash',
            note: 'Holds a single repository lock across selective fetch and integration. --autostash saves staged and working edits separately.',
          },
          {
            title: 'Push branches, detached HEAD & tags',
            cmd: 'rusty push --dry-run team topic:review/topic\nrusty push -u team topic:review/topic\nrusty push team HEAD:review/snapshot\nrusty push team --tags',
            note: '-u records the destination as the upstream after success. Checks remote tips before selecting objects to upload.',
          },
          {
            title: 'Guarded rewrites & remote deletions',
            cmd: 'rusty push --force-with-lease team topic\nrusty push --force-with-lease=topic:<full-commit-id> team topic\nrusty push team --delete topic',
            note: 'Requires a server advertising capabilities: ["ref-cas-v1"]. Refuses to fall back to ordinary POST /refs.',
          },
        ],
      },
    ],
    tables: [
      {
        eyebrow: 'Wire protocol',
        title: 'Compatible server endpoints',
        desc: 'Remote commands communicate over JSON REST endpoints with redirects and proxies disabled. Objects use base64 encoding and SHA-256 verification on download.',
        headers: ['Method', 'Path', 'Purpose'],
        rows: [
          ['POST', '/api/v1/auth/cli/login', 'Verify email + PAT (fallbacks: /api/v1/auth/cli-login, /auth/verify-token)'],
          ['GET / POST', '<repo>/refs', 'List all remote branches or update one branch ref'],
          ['POST', '<repo>/refs/compare-and-swap', 'Optional ref-cas-v1 conditional update or deletion'],
          ['GET / POST', '<repo>/tags', 'Optional extension: list tags or atomically create missing tags'],
          ['GET', '<repo>/objects/<hash>/exists', 'Single-object existence check'],
          ['POST / GET', '<repo>/objects / <repo>/objects/<hash>', 'Upload or download one object'],
          ['POST', '<repo>/objects/batch-{check,store,get}', 'Batch operations (100/chunk on push, automatic per-object fallback)'],
        ],
      },
    ],
    codeCallouts: [
      {
        eyebrow: 'ref-cas-v1',
        title: 'Atomic branch update payload',
        desc: 'For --force-with-lease and --delete, GET <repo>/refs must advertise "capabilities": ["ref-cas-v1"]. Setting expectedCommitHash to null requires an absent branch; setting commitHash to null deletes it.',
        label: 'POST <repo>/refs/compare-and-swap',
        code: `{
  "branch": "team/topic",
  "expectedCommitHash": "<current 64-hex hash>",
  "commitHash": "<new 64-hex hash>"
}`,
      },
    ],
    workflow: {
      eyebrow: 'Example',
      title: 'Connect, authenticate, sync',
      steps: [
        {
          title: 'Add a remote and log in',
          desc: 'Configure origin and verify your personal access token with the server.',
          code: 'rusty remote add origin http://localhost:3000/repos/alice/demo\nrusty login --server http://localhost:3000',
        },
        {
          title: 'Push and pull changes',
          desc: 'Upload missing objects in chunks and integrate upstream updates.',
          code: 'rusty push -u origin main\nrusty pull',
        },
        {
          title: 'Clone a fresh copy',
          desc: 'Download all branches, verify every object SHA-256 hash, and check out the default branch.',
          code: 'rusty clone http://localhost:3000/repos/alice/demo demo-copy',
        },
      ],
    },
    modules: [
      { name: 'src/auth.rs', url: `${BLOB_BASE}/src/auth.rs`, desc: 'PAT login, session & credentials' },
      { name: 'src/remote.rs', url: `${BLOB_BASE}/src/remote.rs`, desc: 'Remote CRUD & tracking refs' },
      { name: 'src/clone.rs', url: `${BLOB_BASE}/src/clone.rs`, desc: 'Atomic & shallow clone' },
      { name: 'src/fetch.rs', url: `${BLOB_BASE}/src/fetch.rs`, desc: 'Level-by-level fetch & pruning' },
      { name: 'src/pull.rs', url: `${BLOB_BASE}/src/pull.rs`, desc: 'Fetch + merge/rebase & autostash' },
      { name: 'src/push.rs', url: `${BLOB_BASE}/src/push.rs`, desc: 'Batch upload, CAS & delete' },
      { name: 'src/push/plan.rs', url: `${BLOB_BASE}/src/push/plan.rs`, desc: 'Upload traversal planner' },
      { name: 'src/tag/sync.rs', url: `${BLOB_BASE}/src/tag/sync.rs`, desc: 'Atomic tag push & fetch' },
    ],
  },
  {
    slug: 'code-knowledge-graph',
    path: '/features/code-knowledge-graph',
    num: '04',
    title: 'Code knowledge graph',
    heroLines: ['Code', 'knowledge', 'graph'],
    pageTitle: 'Code Knowledge Graph — Rusty',
    shortDesc: 'Rust, Python, TypeScript/TSX and Go, with a read-only MCP server.',
    summary:
      'Embedded zero-daemon code intelligence engine (kg) parsing Rust, Python, TypeScript/TSX, and Go with Tree-sitter into redb under .rusty/kg/. Query callers, call chains, and blast radius in milliseconds, run semantic merge pre-checks, or connect AI coding agents over read-only stdio MCP.',
    sourceUrl: `${TREE_BASE}/kg`,
    highlights: [
      { value: '4', label: 'languages: Rust, Python, TypeScript/TSX, Go' },
      { value: '7', label: 'read-only MCP tools over stdio JSON-RPC' },
      { value: 'redb', label: 'embedded store (.rusty/kg/graph.redb)' },
      { value: '0', label: 'daemons or external databases required' },
    ],
    commandGroups: [
      {
        heading: 'Store lifecycle & maintenance',
        desc: 'The knowledge graph is strictly derived state — disable it for one command with -g / --no-graph or omit it at compile time with --no-default-features.',
        items: [
          {
            title: 'Initialize, inspect health & rebuild',
            cmd: 'rusty graph init\nrusty graph status --stats\nrusty graph status --json\nrusty graph verify --json\nrusty graph rebuild',
            note: 'status --json reports available, enabled, active, stale, and freshness without creating a missing store.',
          },
          {
            title: 'Index, incrementally update & remove paths',
            cmd: 'rusty graph index --worktree\nrusty graph index --rev HEAD\nrusty graph update src tests --dry-run --json\nrusty graph remove src/legacy --json',
            note: 'graph remove cleans graph entries only and never deletes working-tree source files.',
          },
          {
            title: 'Backup & recovery',
            cmd: 'rusty graph backup\nrusty graph recover --dry-run --json\nrusty graph recover --json',
            note: 'Prefers graph.redb.backup and validates a staged copy before replacing the active database.',
          },
        ],
      },
      {
        heading: 'Structural queries & impact analysis',
        desc: 'All query subcommands are read-only and enforce bounded depth, node, and budget caps. Queries accept sym:// URIs, qualified names, or unique short names.',
        items: [
          {
            title: 'Overview, symbol lookup & callers',
            cmd: 'rusty graph query overview\nrusty graph query overview --view inventory\nrusty graph query symbol save --language rust --module src/storage\nrusty graph query callers save --tests locations --format json',
            note: '--tests locations collapses Rust test callers into file:line tokens with --snapshot expansion.',
          },
          {
            title: 'Neighborhood & shortest call paths',
            cmd: 'rusty graph query neighborhood hello --depth 2\nrusty graph query neighborhood main --direction callees --edges calls --view named\nrusty graph query callchain --from entry --to save --module src --exclude src/generated',
            note: 'neighborhood caps at depth 5; callchain caps at 32 hops and 5 shortest paths.',
          },
          {
            title: 'Blast radius & diff-based impact',
            cmd: 'rusty graph query impact hello\nrusty graph query impact --staged --format json\nrusty graph query impact --commit HEAD --view named --risk\nrusty graph query impact --between main feature --depth 3',
            note: 'Comparison modes read immutable blobs directly, so they remain accurate even if the active store is stale.',
          },
        ],
      },
      {
        heading: 'Export, benchmarks & standalone kg CLI',
        desc: 'Render architecture diagrams or compact token-efficient summaries, benchmark latencies, or run the standalone MIT/Apache-2.0 kg binary.',
        items: [
          {
            title: 'Export graph diagrams & data',
            cmd: 'rusty graph export --format mermaid > graph.mmd\nrusty graph export --rev HEAD~1 --format dot -o previous.dot\nrusty graph export --format json',
            note: 'Formats: json, dot, mermaid, markdown, llm, and compact. --output writes atomically without overwriting existing files.',
          },
          {
            title: 'Start MCP server or install standalone kg',
            cmd: 'rusty graph mcp\ncargo install --path kg --locked\nkg mcp --path /path/to/repo --store-dir .rusty/kg',
            note: 'Standalone kg defaults --store-dir to .kg, so pass .rusty/kg when pointing it at a Rusty repository.',
          },
        ],
      },
    ],
    tables: [
      {
        eyebrow: 'MCP server',
        title: '7 read-only MCP tools',
        desc: 'Served over newline-delimited JSON-RPC 2.0 on stdin/stdout (supports 2026-07-28 stateless and legacy 2025-11-25 / 2025-06-18 eras). stdout carries protocol messages only; diagnostics go to stderr.',
        headers: ['Tool', 'Required args', 'Purpose'],
        rows: [
          ['kg_get_overview', 'none', 'Repository counts, languages, modules, core types, and entrypoints.'],
          ['kg_query_neighborhood', 'symbol', 'Callers, callees, and related symbols within k hops.'],
          ['kg_blast_radius', 'symbol', 'Direct and transitive dependents, affected files, and risk level.'],
          ['kg_find_callers', 'symbol', 'Direct callers with file and line locations.'],
          ['kg_callchain', 'from, to', 'Shortest call path(s) between two symbols.'],
          ['kg_diff_impact', 'paths or symbols', 'Aggregated blast radius for supplied paths or symbols.'],
          ['kg_get_symbol', 'symbol', 'Symbol URI, kind, file, span, signature, and docstring.'],
        ],
      },
    ],
    codeCallouts: [
      {
        eyebrow: 'Agent config',
        title: 'Connect an MCP client',
        desc: 'Add Rusty to any stdio MCP client. Use the adaptive token_budget, cursor pagination, and if_state tokens for token-efficient agent navigation.',
        label: 'mcpServers JSON',
        code: `{
  "mcpServers": {
    "rusty": {
      "command": "rusty",
      "args": ["graph", "mcp"]
    }
  }
}`,
      },
      {
        eyebrow: 'Configuration',
        title: 'Graph settings in .rusty/config',
        desc: 'Precedence: CLI flag (-g / --no-graph) → environment variables (RUSTY_KG, RUSTY_KG_REQUIRED, RUSTY_KG_STORE_DIR) → .rusty/config → ~/.rustyconfig → defaults.',
        label: '.rusty/config ("kg" section)',
        code: `{
  "kg": {
    "enabled": true,
    "required": false,
    "store_dir": ".rusty/kg",
    "semantic_check": "warn",
    "semantic_check_threshold": "high",
    "max_impact_depth": 8,
    "max_impact_nodes": 500,
    "ignore_files": [".kgignore", ".rustyignore"]
  }
}`,
      },
    ],
    workflow: {
      eyebrow: 'Quick start',
      title: 'Index, query, export',
      steps: [
        {
          title: 'Commit code and inspect graph status',
          desc: 'rusty init and rusty commit automatically maintain .rusty/kg/ when built with default features.',
          code: 'rusty graph status --stats',
        },
        {
          title: 'Query structure and blast radius',
          desc: 'Explore repository overview, callers, and impact radius without running a daemon.',
          code: 'rusty graph query overview\nrusty graph query callers hello\nrusty graph query impact hello',
        },
        {
          title: 'Export a Mermaid diagram or serve MCP',
          desc: 'Render diagrams for documentation or expose read-only context to an AI coding agent.',
          code: 'rusty graph export --format mermaid > graph.mmd\nrusty graph mcp',
        },
      ],
    },
    modules: [
      { name: 'src/codegraph/', url: `${TREE_BASE}/src/codegraph`, desc: 'Hooks, config, semantic merge & bench' },
      { name: 'kg/src/model/', url: `${TREE_BASE}/kg/src/model`, desc: 'Nodes, edges & sym:// URIs' },
      { name: 'kg/src/parser/', url: `${TREE_BASE}/kg/src/parser`, desc: 'Tree-sitter adapters (4 languages)' },
      { name: 'kg/src/resolver/', url: `${TREE_BASE}/kg/src/resolver`, desc: 'Cross-file symbol linking' },
      { name: 'kg/src/storage/', url: `${TREE_BASE}/kg/src/storage`, desc: 'Embedded redb store & indices' },
      { name: 'kg/src/engine/', url: `${TREE_BASE}/kg/src/engine`, desc: 'Incremental indexer & locking' },
      { name: 'kg/src/query/', url: `${TREE_BASE}/kg/src/query`, desc: 'Bounded traversals & exports' },
      { name: 'kg/src/mcp/', url: `${TREE_BASE}/kg/src/mcp`, desc: 'Dual-era stdio MCP server' },
    ],
  },
];

export const FEATURE_BY_SLUG = Object.fromEntries(
  FEATURE_PAGES.map((page) => [page.slug, page])
);
