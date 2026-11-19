/**
 * 仓库里已经公开的加密示例值和开发默认值。
 * 生产环境拒绝把它们当作密钥；合法的独立密钥按原算法使用。
 */

export const PUBLIC_ENCRYPTION_KEY_VALUES = [
  'galileo-default-encryption-key-change-in-production',
  'galileo-default-encryption-key-please-change-in-production',
] as const;

export function isPublicEncryptionKey(key: string | undefined | null): boolean {
  if (!key) return false;
  return (PUBLIC_ENCRYPTION_KEY_VALUES as readonly string[]).includes(key);
}

/**
 * 生产环境必须提供独立密钥。缺失或仍为公开示例/开发默认值时抛错。
 * 不改写密钥本身，调用方继续用返回值走原来的加解密。
 */
export function assertProductionEncryptionKey(key: string | undefined, envName: string): string {
  if (!key || isPublicEncryptionKey(key)) {
    throw new Error(
      `${envName} 在生产环境必须是独立密钥：缺失，或仍为仓库中的公开示例/开发默认值时拒绝加解密`
    );
  }
  return key;
}
