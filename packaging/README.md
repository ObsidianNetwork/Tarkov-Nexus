# Package Manager Manifests (Local Review)

These manifests are prepared for **Tarkov Nexus v3.4.1** (`TarkovNexus-v3.4.1-Windows-x64.zip`).

## 1. Winget (`microsoft/winget-pkgs`)

Validate locally on Windows:

```powershell
winget validate --manifest .\packaging\winget\manifests\o\ObsidianNetwork\TarkovNexus\3.4.1
```

When ready to submit to `microsoft/winget-pkgs`:

1. Fork `microsoft/winget-pkgs` and create a branch (for example `ObsidianNetwork.TarkovNexus-3.4.1`).
2. Copy `manifests/o/ObsidianNetwork/TarkovNexus/3.4.1/` into the fork's `manifests/o/ObsidianNetwork/TarkovNexus/3.4.1/` directory.
3. Open a pull request against `microsoft/winget-pkgs` (or activate the included `.github/workflows/winget-release.yml` workflow by adding a `WINGET_TOKEN` GitHub PAT with `public_repo` scope under **Settings → Secrets and variables → Actions** once the initial package PR merges).

## 2. Scoop (`ObsidianNetwork/scoop-bucket`)

Note that Scoop's official `Extras` bucket typically requires repositories to have at least 30 GitHub stars. Until then, you can publish a lightweight `ObsidianNetwork/scoop-bucket` repository containing `bucket/tarkov-nexus.json` so players can install directly via:

```powershell
scoop bucket add obsidiannetwork https://github.com/ObsidianNetwork/scoop-bucket
scoop install obsidiannetwork/tarkov-nexus
```
