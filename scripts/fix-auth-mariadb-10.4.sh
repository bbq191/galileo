#!/usr/bin/env bash
# MariaDB 10.4 账号示例。没有操作者提供的配置时直接失败，不写入默认口令，也不授权给全部主机。
#
# 10.4 事实（对照 MariaDB 文档，而不是把旧的可执行口令留在仓库里）：
# - 账号与全局权限在 mysql.global_priv；mysql.user 是其上的视图，不要 UPDATE 该视图。
# - ALTER USER ... IDENTIFIED BY '明文' 可用。服务端会哈希明文。本脚本不调用 PASSWORD()，也不预置哈希。
# - IDENTIFIED BY 只适用于 mysql_native_password / mysql_old_password。省略口令会得到无密码账号，本脚本不允许。
# - 管理连接使用 mode 600/400 的 defaults-extra-file，口令不出现在本文件和命令行参数里。
#
# 必需环境变量：
#   GALILEO_MYSQL_DEFAULTS_FILE  mysql --defaults-extra-file 用的文件
#   GALILEO_DB_ACCOUNT           要创建或修改的账号名
#   GALILEO_DB_HOST              账号主机，禁止 % 和 *
#   GALILEO_DB_SCHEMA            仅授予该库的 SELECT
#   GALILEO_DB_PASSWORD          至少 12 个字符，由操作者提供

set -euo pipefail

fail() {
  printf '%s\n' "$1" >&2
  exit 1
}

: "${GALILEO_MYSQL_DEFAULTS_FILE:=}"
: "${GALILEO_DB_ACCOUNT:=}"
: "${GALILEO_DB_HOST:=}"
: "${GALILEO_DB_SCHEMA:=}"
: "${GALILEO_DB_PASSWORD:=}"

[[ -n "$GALILEO_MYSQL_DEFAULTS_FILE" ]] || fail "缺少 GALILEO_MYSQL_DEFAULTS_FILE"
[[ -n "$GALILEO_DB_ACCOUNT" ]] || fail "缺少 GALILEO_DB_ACCOUNT"
[[ -n "$GALILEO_DB_HOST" ]] || fail "缺少 GALILEO_DB_HOST"
[[ -n "$GALILEO_DB_SCHEMA" ]] || fail "缺少 GALILEO_DB_SCHEMA"
[[ -n "$GALILEO_DB_PASSWORD" ]] || fail "缺少 GALILEO_DB_PASSWORD"

[[ "$GALILEO_DB_HOST" != "%" && "$GALILEO_DB_HOST" != "*" ]] || fail "账号主机不能是通配符"
[[ "$GALILEO_DB_HOST" =~ ^[A-Za-z0-9._-]+$ ]] || fail "账号主机含有不允许的字符"
[[ "$GALILEO_DB_ACCOUNT" =~ ^[A-Za-z_][A-Za-z0-9_]*$ ]] || fail "账号名不合法"
[[ "$GALILEO_DB_SCHEMA" =~ ^[A-Za-z_][A-Za-z0-9_]*$ ]] || fail "库名不合法"

case "$GALILEO_DB_SCHEMA" in
  mysql|information_schema|performance_schema|sys)
    fail "不能把示例授权指到系统库"
    ;;
esac

[[ ${#GALILEO_DB_PASSWORD} -ge 12 ]] || fail "口令至少 12 个字符"
[[ "$GALILEO_DB_PASSWORD" != *$'\n'* ]] || fail "口令不能包含换行"
case "$GALILEO_DB_PASSWORD" in
  password|changeme|galileo|admin|root|123456789012)
    fail "拒绝常见弱口令"
    ;;
esac

[[ -f "$GALILEO_MYSQL_DEFAULTS_FILE" ]] || fail "defaults 文件不存在"
mode=$(stat -c '%a' "$GALILEO_MYSQL_DEFAULTS_FILE")
[[ "$mode" == "600" || "$mode" == "400" ]] || fail "defaults 文件权限必须是 600 或 400"

command -v mysql >/dev/null 2>&1 || fail "未找到 mysql 客户端，未做任何授权"

escaped=${GALILEO_DB_PASSWORD//\'/\'\'}
sql="CREATE USER IF NOT EXISTS '${GALILEO_DB_ACCOUNT}'@'${GALILEO_DB_HOST}' IDENTIFIED BY '${escaped}';
ALTER USER '${GALILEO_DB_ACCOUNT}'@'${GALILEO_DB_HOST}' IDENTIFIED BY '${escaped}';
GRANT SELECT ON \`${GALILEO_DB_SCHEMA}\`.* TO '${GALILEO_DB_ACCOUNT}'@'${GALILEO_DB_HOST}';
FLUSH PRIVILEGES;"

printf '%s\n' "$sql" | mysql --defaults-extra-file="$GALILEO_MYSQL_DEFAULTS_FILE" --batch
printf '%s\n' "已提交账号变更（未打印口令）"
