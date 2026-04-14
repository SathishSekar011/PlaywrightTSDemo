import * as dotenv from 'dotenv';
import * as path from 'path';
import { LogLevel, Logger } from './Logger';

export class Config {
  private static instance: Config;
  private config: { [key: string]: string } = {};

  private constructor() {
    this.loadConfig();
  }

  static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }

  private loadConfig(): void {
    // Load defaults first
    const defaultsPath = path.resolve('.env.defaults');
    dotenv.config({ path: defaultsPath });

    // Load environment-specific overrides
    const envPath = path.resolve('.env');
    dotenv.config({ path: envPath, override: true });

    // Set log level from environment
    const logLevel = process.env.LOG_LEVEL?.toUpperCase();
    if (logLevel) {
      switch (logLevel) {
        case 'ERROR':
          Logger.setLogLevel(LogLevel.ERROR);
          break;
        case 'WARN':
          Logger.setLogLevel(LogLevel.WARN);
          break;
        case 'INFO':
          Logger.setLogLevel(LogLevel.INFO);
          break;
        case 'DEBUG':
          Logger.setLogLevel(LogLevel.DEBUG);
          break;
      }
    }

    Logger.info('Configuration loaded successfully');
  }

  get(key: string, defaultValue?: string): string {
    return process.env[key] || defaultValue || '';
  }

  getNumber(key: string, defaultValue: number = 0): number {
    const value = this.get(key);
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? defaultValue : parsed;
  }

  getBoolean(key: string, defaultValue: boolean = false): boolean {
    const value = this.get(key).toLowerCase();
    if (value === 'true' || value === '1' || value === 'yes') {
      return true;
    }
    if (value === 'false' || value === '0' || value === 'no') {
      return false;
    }
    return defaultValue;
  }

  // Common configuration getters
  get baseUrl(): string {
    return this.get('BASE_URL', 'https://demo.nopcommerce.com/');
  }

  get browser(): string {
    return this.get('BROWSER', 'chromium');
  }

  get headless(): boolean {
    return this.getBoolean('HEADLESS', false);
  }

  get timeout(): number {
    return this.getNumber('TIMEOUT', 30000);
  }

  get slowMo(): number {
    return this.getNumber('SLOW_MO', 0);
  }

  get screenshotOnFailure(): boolean {
    return this.getBoolean('SCREENSHOT_ON_FAILURE', true);
  }

  get testDataPath(): string {
    return this.get('TEST_DATA_PATH', './src/data/');
  }

  get workers(): number {
    return this.getNumber('WORKERS', 4);
  }

  get retries(): number {
    return this.getNumber('RETRIES', 1);
  }
}

// Export singleton instance
export const config = Config.getInstance();