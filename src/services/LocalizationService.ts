import ja from '../locales/ja.json';
import en from '../locales/en.json';
import zh from '../locales/zh.json';

type Language = 'ja' | 'en' | 'zh';
type TranslationKey = string;

class LocalizationService {
  private static instance: LocalizationService;
  private currentLanguage: Language = 'ja'; // 默认日文
  
  private translations = {
    ja,
    en,
    zh
  };
  
  private constructor() {}
  
  public static getInstance(): LocalizationService {
    if (!LocalizationService.instance) {
      LocalizationService.instance = new LocalizationService();
    }
    return LocalizationService.instance;
  }
  
  public setLanguage(language: Language): void {
    this.currentLanguage = language;
  }
  
  public getLanguage(): Language {
    return this.currentLanguage;
  }
  
  public t(key: TranslationKey, params?: Record<string, string>): string {
    const keys = key.split('.');
    let value: any = this.translations[this.currentLanguage];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        console.warn(`Translation key not found: ${key}`);
        return key; // 返回原始key作为后备
      }
    }
    
    if (typeof value === 'string' && params) {
      // 替换参数 {name} -> actual value
      return Object.entries(params).reduce((str, [key, val]) => 
        str.replace(new RegExp(`\\{${key}\\}`, 'g'), val), value
      );
    }
    
    return value || key;
  }
}

export default LocalizationService.getInstance();