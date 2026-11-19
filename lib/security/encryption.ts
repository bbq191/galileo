/**
 * 数据加密/解密工具
 *
 * 功能：
 * - 密码加密和解密
 * - 使用 AES-256-GCM 算法
 * - 支持密钥轮换
 */

import crypto from 'crypto';
import {
  assertProductionEncryptionKey,
  PUBLIC_ENCRYPTION_KEY_VALUES,
} from '@/lib/security/encryption-key-policy';

/**
 * 加密配置
 */
export interface EncryptionConfig {
  /** 加密算法 */
  algorithm?: string;
  /** 加密密钥（32字节，用于 AES-256） */
  key?: string;
  /** 编码格式 */
  encoding?: BufferEncoding;
}

/**
 * 加密结果
 */
export interface EncryptedData {
  /** 加密后的数据 */
  encrypted: string;
  /** 初始化向量 (IV) */
  iv: string;
  /** 认证标签 (Auth Tag) */
  authTag: string;
}

/**
 * 加密管理器类
 */
export class EncryptionManager {
  private algorithm: string;
  private key: Buffer;
  private encoding: BufferEncoding;

  constructor(config: EncryptionConfig = {}) {
    this.algorithm = config.algorithm || 'aes-256-gcm';
    this.encoding = config.encoding || 'hex';

    // 显式配置优先，其次环境变量。生产环境拒绝缺失和公开示例/开发默认值。
    // 非生产仍回退到原开发默认值，已有的开发密文可以继续解密。
    const provided = config.key || process.env.ENCRYPTION_KEY;
    const keyString = process.env.NODE_ENV === 'production'
      ? assertProductionEncryptionKey(provided, 'ENCRYPTION_KEY')
      : (provided || this.generateDefaultKey());

    // 确保密钥长度正确（AES-256 需要 32 字节）
    this.key = this.normalizeKey(keyString);
  }

  /**
   * 加密数据
   */
  encrypt(plaintext: string): EncryptedData {
    try {
      // 生成随机 IV（初始化向量）
      const iv = crypto.randomBytes(16);

      // 创建加密器
      const cipher = crypto.createCipheriv(this.algorithm, this.key, iv) as crypto.CipherGCM;

      // 加密数据
      let encrypted = cipher.update(plaintext, 'utf8', this.encoding);
      encrypted += cipher.final(this.encoding);

      // 获取认证标签（GCM 模式）
      const authTag = cipher.getAuthTag();

      return {
        encrypted,
        iv: iv.toString(this.encoding),
        authTag: authTag.toString(this.encoding),
      };
    } catch (error) {
      throw new Error(`加密失败: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * 解密数据
   */
  decrypt(encryptedData: EncryptedData): string {
    try {
      // 解析 IV 和 authTag
      const iv = Buffer.from(encryptedData.iv, this.encoding);
      const authTag = Buffer.from(encryptedData.authTag, this.encoding);

      // 创建解密器
      const decipher = crypto.createDecipheriv(this.algorithm, this.key, iv) as crypto.DecipherGCM;
      decipher.setAuthTag(authTag);

      // 解密数据
      let decrypted = decipher.update(encryptedData.encrypted, this.encoding, 'utf8');
      decrypted += decipher.final('utf8');

      return decrypted;
    } catch (error) {
      throw new Error(`解密失败: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * 加密字符串（简化接口）
   *
   * 返回格式: <encrypted>:<iv>:<authTag>
   */
  encryptString(plaintext: string): string {
    const encrypted = this.encrypt(plaintext);
    return `${encrypted.encrypted}:${encrypted.iv}:${encrypted.authTag}`;
  }

  /**
   * 解密字符串（简化接口）
   */
  decryptString(encryptedString: string): string {
    const parts = encryptedString.split(':');

    if (parts.length !== 3) {
      throw new Error('加密字符串格式无效');
    }

    const encryptedData: EncryptedData = {
      encrypted: parts[0],
      iv: parts[1],
      authTag: parts[2],
    };

    return this.decrypt(encryptedData);
  }

  /**
   * 规范化密钥（确保32字节）
   */
  private normalizeKey(keyString: string): Buffer {
    // 使用 SHA-256 哈希确保密钥长度为 32 字节
    return crypto.createHash('sha256').update(keyString).digest();
  }

  /**
   * 生成默认密钥
   *
   * 注意：生产环境应该使用环境变量配置密钥！
   */
  private generateDefaultKey(): string {
    console.warn(
      '⚠️ 警告: 正在使用默认加密密钥！生产环境请设置环境变量 ENCRYPTION_KEY'
    );
    return PUBLIC_ENCRYPTION_KEY_VALUES[1];
  }

  /**
   * 验证加密密钥是否有效
   */
  static validateKey(key: string): boolean {
    return key.length >= 16; // 最少 16 字符
  }

  /**
   * 生成随机密钥
   */
  static generateKey(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex');
  }
}

/**
 * 默认加密管理器实例。缓存键包含环境和密钥配置，避免换密钥后仍用旧实例。
 */
let defaultEncryptionManager: EncryptionManager | null = null;
let defaultEncryptionStamp = '';

/**
 * 获取默认加密管理器
 */
export function getEncryptionManager(): EncryptionManager {
  const stamp = `${process.env.NODE_ENV ?? ''}\0${process.env.ENCRYPTION_KEY ?? ''}`;
  if (!defaultEncryptionManager || defaultEncryptionStamp !== stamp) {
    defaultEncryptionManager = new EncryptionManager();
    defaultEncryptionStamp = stamp;
  }
  return defaultEncryptionManager;
}

/**
 * 便捷加密函数
 */
export function encryptPassword(password: string): string {
  return getEncryptionManager().encryptString(password);
}

/**
 * 便捷解密函数
 *
 * 生产环境失败即抛错：缺失密钥、公开示例/开发默认值、错误密钥或损坏密文都不会回退成原文或空串。
 * 非生产环境仍把「无法按本格式解密」的旧明文记录原样返回，便于本地读取尚未加密的旧值。
 * 这不是迁移。用旧默认密钥加密过的数据，必须由操作者在维护窗口自行导出并用新密钥重加密；本函数不重加密、不删除数据。
 * 未知旧密文不能当成已经迁移。
 */
export function decryptPassword(encryptedPassword: string): string {
  const manager = getEncryptionManager();
  try {
    return manager.decryptString(encryptedPassword);
  } catch (error) {
    if (process.env.NODE_ENV === 'production') {
      throw error instanceof Error ? error : new Error('生产环境解密失败');
    }
    console.warn('非生产环境解密失败，未加密的旧记录按原样返回；生产环境会直接失败');
    return encryptedPassword;
  }
}
