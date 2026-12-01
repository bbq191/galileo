# 通用化剩余补丁

- Task ID: 2026-12-01-remaining-sanitize
- 负责 bot: galileo
- 状态: done
- 执行方: box-agent
- 分支: feat/remaining-sanitize（从最新 origin/main 切出）
- 更新时间: 2026-12-01T10:14:37+08:00
- 引用: 2026-11-19-generalize-sanitize

## 需求原文

> 改成 done，过时字段一并更新，剩余补丁另记。

本单只收 `2026-11-19-generalize-sanitize` 合入 main 之后仍未入库的代码与文档补丁。不含那张旧单的状态改写，也不提交二审回执文件。

## 输入

- 背景：见 `2026-11-19-generalize-sanitize` 的审查栏与未测项。主体已合入 `8855c72`；本单基于当时相对该提交准备、但未入库的补丁，在最新 `origin/main` 上重做并重新核验，不要假设可以干净地直接打到当前 tip。

## 涉及文件

- `lib/database/encryption.ts`
- `__tests__/lib/encryption-production.test.ts`
- `scripts/fix-auth-mariadb-10.4.sh`
- `__tests__/scripts/mariadb-auth-example.test.ts`
- `manual/security.md`
- `docs/dependency-licenses.md`

## 约束

- 不做：不合并、不发版、不部署、不改仓库可见性、不加项目许可证、不改写历史、不提交二审回执、不在仓库中写入代码助手或二审工具名、不把 `2026-11-19-generalize-sanitize` 改回非标准状态、不处理依赖升级或漏洞修复
- 只在上面的分支工作；不合并；不改「涉及文件」以外的文件，确需改时写进「结果 → 偏离」
- 提交信息用中文，`feat:` / `fix:` / `docs:` 等前缀 + 正文，不加 Co-Authored-By
- 不读密钥、`.env`、认证材料
- 许可证清单只记录可核对事实：已安装包用其 `package.json` 的 `license` 字段；当前环境未装上的可选包可用 `package-lock.json` 里的 `license` 字段；两边都没有可用声明时才记为「未知」。不要编造许可证。数量必须按当前 lockfile 与安装结果重新统计，不要照抄旧补丁里的数字
- 风险点：生产加解密空串边界；手册中的密钥更换说明不得写成已实测的迁移步骤

## 分步任务

1. [ ] 改 `lib/database/encryption.ts`：`encryptPassword` / `decryptPassword` 在生产环境遇到空串时，仍返回空串，但须先走密钥校验，缺失或公开示例密钥应当失败；非生产和合法密钥下空串仍是空串。自检：`npx jest --watchman=false --runInBand __tests__/lib/encryption-production.test.ts` 通过，并覆盖该空串行为。
2. [ ] 改 `scripts/fix-auth-mariadb-10.4.sh`：不要用 GNU `stat -c` 检查 defaults 文件权限，改用仓库已依赖的 `node` 读取权限（八进制，仍只接受 `600` 或 `400`）；找不到 `node` 时失败退出，不继续授权。自检：`npx jest --watchman=false --runInBand __tests__/scripts/mariadb-auth-example.test.ts` 通过；必要时把测试的 `PATH` 补上 `node` 所在目录。
3. [ ] 改 `manual/security.md`：写明仓库里没有经过实测的就地重加密命令；不要只改环境变量后继续读写旧密文，也不要删除仍要用旧密钥才能读出的记录；空字符串表示当时没有密码、不是迁移完成标记，生产环境即使遇到空串也先拒绝缺失或公开示例密钥；更换密钥须在维护窗口备份后，用仍配置着旧密钥的应用读出并确认，再换新密钥后通过应用重新保存，读不出来就停。不要把未验证步骤写成已验证。
4. [ ] 按约束中的规则重写 `docs/dependency-licenses.md`，不要手工捏造条目。自检：未知项只出现在两边都没有可用声明时；文件仍声明这不是项目许可证、不表示可以发布。

## 验收标准

- [ ] 生产环境对空串加解密会先拒绝缺失或公开示例密钥；合法密钥与非生产下空串仍往返为空串
- [ ] MariaDB 示例脚本的权限检查在没有 GNU `stat -c` 时仍能工作，且缺 `node` 时失败关闭
- [ ] 手册中的密钥更换与空串说明与代码行为一致，且未声称已用真实数据库验证
- [ ] 依赖许可证清单按当前 lockfile 与安装结果重新生成，规则符合约束
- [ ] `npx jest --watchman=false --runInBand __tests__/lib/encryption-production.test.ts __tests__/scripts/mariadb-auth-example.test.ts` 通过；`npx tsc --noEmit` 与相关 lint 通过
- [ ] 「不做」的事确实没做

## 交付物

代码提交到上面的分支并推送；「结果」填好；状态改为 done 或 blocked。

## 给执行方的指令

box（`box-agent`）用 `oc-exec /home/box/repos/galileo .dev/tasks/2026-12-01-remaining-sanitize.md --push`：状态、结果和推送由包装器处理，执行器只按「分步任务」改代码并跑验收命令。`--push` 时提交信息带 `[skip-notify]`，只发唤醒 B（不发唤醒 A）。不加 `--push` 时只在 box 本地提交，靠唤醒 B 通知。

## 结果
- 执行方 / 开始–结束时间：box-agent（oc-exec） / 2026-12-01T10:10:27+08:00–2026-12-01T10:14:37+08:00
- base..head：`2541534e2af3af47d7671d023f7f09b8823e0a7f..27cb73b1e2d370ae6dfa8ffd6ab343ea68f1d892`
- 提交：
  | 提交号 | 说明 |
  |---|---|
  | d51fe74 | chore: 开始执行任务单 2026-12-01-remaining-sanitize [skip-notify] |
  | 27cb73b | fix: 补齐加密空串与 MariaDB 权限检查 |
- 改动文件：`.dev/tasks/2026-12-01-remaining-sanitize.md`,`__tests__/lib/encryption-production.test.ts` `__tests__/scripts/mariadb-auth-example.test.ts`,`docs/dependency-licenses.md` `lib/database/encryption.ts`,`manual/security.md` `scripts/fix-auth-mariadb-10.4.sh`
- 测试：包装器未代跑验收命令，由负责 bot 按任务单核对
- 遇到的问题：无
- 偏离：无
- 新建文件（线索）：无
- 未完成：无
- 运行记录：`/home/box/oc-runs/2026-12-01-remaining-sanitize-20261201-101027.json`
- 日志：`/home/box/oc-runs/2026-12-01-remaining-sanitize-20261201-101027.log`
- 模型：`opencode-go/deepseek-v4.1-flash`
- 用时：实际运行 4.2 分钟（墙钟 250s / 实际运行 250s；超时按实际运行计）

## 审查

<!-- 负责 bot 填写：结论、关键 path:line、测试通过与否；长证据另放或只写路径。不要把回执文件提交进仓库，也不要在本栏写代码助手或二审工具名。 -->
- 验收：
- 二审：
- 合并：
