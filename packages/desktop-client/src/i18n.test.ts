import i18n from 'i18next';

import { availableLanguages, setI18NextLanguage } from './i18n';

vi.mock('i18next', () => {
  const i18nMock = {
    use: vi.fn().mockReturnThis(),
    init: vi.fn().mockResolvedValue(undefined),
    changeLanguage: vi.fn(),
  };
  return {
    default: i18nMock,
  };
});

vi.mock('./languages', () => ({
  languages: {
    '/locale/en.json': vi.fn(),
    '/locale/ms.json': vi.fn(),
  },
}));

vi.hoisted(vi.resetModules);

describe('setI18NextLanguage', () => {
  beforeEach(async () => {
    vi.clearAllMocks();
  });

  afterEach(vi.unstubAllGlobals);

  test('only exposes Bahasa Melayu', () => {
    expect(availableLanguages).toEqual(['ms']);
  });

  test('falls back to Bahasa Melayu when no language is provided', () => {
    vi.stubGlobal('navigator', { language: 'en-US' });

    setI18NextLanguage('');

    expect(vi.mocked(i18n).changeLanguage).toHaveBeenCalledWith('ms');
  });

  test('sets Bahasa Melayu when it is requested', () => {
    setI18NextLanguage('ms');

    expect(vi.mocked(i18n).changeLanguage).toHaveBeenCalledWith('ms');
  });

  test('falls back to Bahasa Melayu when the provided language is unavailable', () => {
    vi.spyOn(console, 'info');

    setI18NextLanguage('unknown');

    expect(console.info).toHaveBeenCalledWith(
      'Unknown locale unknown, falling back to ms',
    );
    expect(vi.mocked(i18n).changeLanguage).toHaveBeenCalledWith('ms');
  });

  test('falls back to Bahasa Melayu for a region code', () => {
    const language = 'ms-MY';

    setI18NextLanguage(language);

    expect(vi.mocked(i18n).changeLanguage).toHaveBeenCalledWith('ms');
  });

  test('falls back to Bahasa Melayu for English input', () => {
    setI18NextLanguage('EN');

    expect(vi.mocked(i18n).changeLanguage).toHaveBeenCalledWith('ms');
  });
});
