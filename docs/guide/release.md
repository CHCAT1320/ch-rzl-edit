# 发布与构建工作流

本页描述从版本号到 Release 产物的完整顺序。发布流程分为 **自动发布草稿** 和 **向已有 Release 追加产物** 两条路径。

## 总览

```mermaid
flowchart TD
  A["更新版本号<br/>package.json / Cargo.toml / Cargo.lock / tauri.conf.json"] --> B["本地构建校验<br/>bun run build"]
  B --> C["提交并推送 main"]
  C --> D["创建并推送标签<br/>vX.Y.Z"]
  D --> E["Release workflow / prepare<br/>解析标签与模式"]
  E --> F["矩阵构建"]
  F --> F1["Windows x64<br/>NSIS / MSI / Portable"]
  F --> F2["Windows arm64<br/>NSIS / MSI / Portable"]
  F --> F3["macOS universal<br/>DMG"]
  F --> F4["Linux x64<br/>DEB / RPM / AppImage"]
  F --> F5["Linux arm64<br/>DEB / RPM / AppImage"]
  F1 --> G["上传 workflow artifacts"]
  F2 --> G
  F3 --> G
  F4 --> G
  F5 --> G
  G --> H["汇总产物并生成 SHA256SUMS.txt"]
  H --> I{"Release 是否已存在？"}
  I -- "否（标签推送）" --> J["创建 draft release"]
  I -- "是（手动追加）" --> K["保留现有发布状态"]
  J --> L["上传全部产物"]
  K --> L
  L --> M["人工检查草稿"]
  M --> N["修改发布说明并发布"]
```

## 构建矩阵

| 平台 | Runner | CPU | 产物 |
| --- | --- | --- | --- |
| Windows | `windows-latest` | x64 | NSIS、MSI、便携版 ZIP |
| Windows | `windows-latest` | arm64 | NSIS、MSI、便携版 ZIP |
| macOS | `macos-15-intel` | universal | DMG |
| Linux | `ubuntu-22.04` | x64 | DEB、RPM、AppImage |
| Linux | `ubuntu-24.04-arm` | arm64 | DEB、RPM、AppImage |

所有构建使用同一个标签对应的源码。Rust 缓存按目标三元组分开，避免不同架构互相污染。

## 自动发布顺序

1. 修改版本号并确认四份版本文件一致：
   ```bash
   bun run version:bump 0.1.7
   bun run version:check
   ```
2. 本地构建并通过：
   ```bash
   bun run build
   ```
3. 提交并推送 `main`。
4. 创建并推送标签：
   ```bash
   bun run release:tag
   # 或
   git tag -a v0.1.7 -m "v0.1.7"
   git push origin v0.1.7
   ```
5. Release workflow 在标签推送后自动执行：
   - `prepare` 解析标签与模式；
   - 五组矩阵构建并行执行；
   - 汇总产物并生成 `SHA256SUMS.txt`；
   - 创建 **draft release** 并上传全部产物。
6. 在 GitHub Release 页面检查草稿，补充说明后手动发布。

## 向已有 Release 追加产物

适用于给已发布版本补充新平台或重新上传产物，例如给 `v0.1.7` 增加 macOS/Linux：

1. 打开 **Actions → Release → Run workflow**。
2. `tag` 填写已有标签，例如 `v0.1.7`。
3. `mode` 选择 `append`。
4. 等待矩阵构建和上传完成。

`append` 不会修改已有 Release 的发布状态和说明，只上传/覆盖同名产物。`SHA256SUMS.txt` 会按本次全部产物重新生成。

### 只构建缺失平台并复用已有产物

`only` 可选择要构建的平台，`reuse_run_id` 可复用一次已有运行的全部 artifacts：

```text
only: windows-arm64,macos-universal,linux-arm64
reuse_run_id: 47130763107
```

上例只构建三个缺失平台，并把该运行中已经生成的 Windows x64、Linux x64 产物一起汇总到 Release，不会重复构建已有平台。

`only` 可选值：

- `all`
- `windows-x64`
- `windows-arm64`
- `macos-universal`
- `linux-x64`
- `linux-arm64`

## 产物命名

- Windows：`ch-rzl-edit_<version>_<arch>-setup.exe`、`ch-rzl-edit_<version>_<arch>_en-US.msi`、`ch-rzl-edit_v<version>_windows-<arch>-portable.zip`
- macOS：`ch-rzl-edit_<version>_macos-universal.dmg`
- Linux：`ch-rzl-edit_<version>_linux-x64.deb` / `.rpm` / `.AppImage`
- Linux arm64：`ch-rzl-edit_<version>_linux-arm64.deb` / `.rpm` / `.AppImage`

## 签名与平台限制

- 当前 macOS 构建为未签名产物；首次打开可能需要在系统设置中允许，或后续配置 Apple 签名/公证密钥。
- Linux 构建依赖 WebKitGTK；AppImage 在部分发行版需要 `libfuse2`。
- 矩阵中的 `ubuntu-24.04-arm` 需要仓库具备可用的 ARM64 GitHub-hosted runner；不可用时可将该矩阵项改为自托管 ARM64 runner。
