export const RUSTY_LINKS = {
  repo: 'https://github.com/DeepArnav1102/rusty',
  releases: 'https://github.com/DeepArnav1102/rusty/releases',
  license: 'https://github.com/DeepArnav1102/rusty/blob/master/LICENSE',
};

export const PREREQUISITES = [
  {
    name: 'Rust 1.88+',
    detail: 'With Cargo for building and installing binaries onto PATH.',
  },
  {
    name: 'Git',
    detail: 'Required to fetch and clone the repository from GitHub.',
  },
  {
    name: 'C compiler',
    detail:
      'Needed for the default knowledge-graph build. Skip it with --no-default-features.',
  },
];

export const UPGRADE_COMMAND =
  'cargo install --git https://github.com/DeepArnav1102/rusty.git --locked --force';

export const INSTALL_TABS = [
  {
    id: 'cargo-unix',
    label: 'Linux / macOS (Cargo)',
    shortLabel: 'Linux / macOS',
    note: null,
    blocks: [
      {
        label: 'Install directly from GitHub onto PATH',
        code: 'cargo install --git https://github.com/DeepArnav1102/rusty.git --locked',
      },
      {
        label: 'Minimal build (no knowledge graph, no C compiler needed)',
        code: 'cargo install --git https://github.com/DeepArnav1102/rusty.git --locked --no-default-features',
      },
      {
        label: 'Optional standalone kg knowledge-graph CLI',
        code: 'cargo install --git https://github.com/DeepArnav1102/rusty.git --locked kg',
      },
      {
        label: 'Add Cargo bin directory to PATH (if command not found)',
        code: 'export PATH="$HOME/.cargo/bin:$PATH"',
      },
      {
        label: 'Verify installation',
        code: 'rusty --version\nrty --version',
      },
    ],
  },
  {
    id: 'arch-pacman',
    label: 'Arch Linux (pacman)',
    shortLabel: 'Arch Linux',
    note: 'sudo pacman -S rusty is not yet in Arch repos or the AUR, so install prerequisites with sudo pacman and build with cargo.',
    blocks: [
      {
        label: 'Install prerequisites via pacman and install Rusty',
        code: 'sudo pacman -S --needed rust gcc git pkg-config openssl\ncargo install --git https://github.com/DeepArnav1102/rusty.git --locked',
      },
      {
        label: 'Verify installation',
        code: 'rusty --version\nrty --version',
      },
    ],
  },
  {
    id: 'windows-powershell',
    label: 'Windows Terminal (PowerShell)',
    shortLabel: 'Windows',
    note: null,
    blocks: [
      {
        label: '1. Install Git and Rustup',
        code: 'winget install --id Git.Git -e\nwinget install --id Rustlang.Rustup -e',
      },
      {
        label: '2. Install C++ build tools (required for default knowledge-graph build)',
        code: 'winget install --id Microsoft.VisualStudio.2022.BuildTools --override "--passive --wait --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"',
      },
      {
        label: '3. Install rusty and rty into %USERPROFILE%\\.cargo\\bin',
        code: 'cargo install --git https://github.com/DeepArnav1102/rusty.git --locked',
      },
      {
        label: 'Optional: minimal build without C++ build tools / knowledge graph',
        code: 'cargo install --git https://github.com/DeepArnav1102/rusty.git --locked --no-default-features',
      },
      {
        label: 'Add Cargo bin directory to Windows User PATH (if command not found)',
        code: '[Environment]::SetEnvironmentVariable("Path", [Environment]::GetEnvironmentVariable("Path", "User") + ";$env:USERPROFILE\\.cargo\\bin", "User")',
      },
      {
        label: 'Verify installation',
        code: 'rusty --version\nrty --version',
      },
    ],
  },
  {
    id: 'from-source',
    label: 'Clone & Build from Source',
    shortLabel: 'From source',
    note: null,
    blocks: [
      {
        label: 'Clone repository and install onto PATH',
        code: 'git clone https://github.com/DeepArnav1102/rusty.git\ncd rusty\ncargo install --path . --locked',
      },
      {
        label: 'Optional standalone kg CLI',
        code: 'cargo install --path kg --locked',
      },
      {
        label: 'Verify installation',
        code: 'rusty --version\nrty --version\nrusty graph --help',
      },
    ],
  },
];
