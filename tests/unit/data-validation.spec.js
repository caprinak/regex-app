import regexData from '../../static/regex/data.json';

describe('Data Structure Validation', () => {
  test('data.json should be an array', () => {
    expect(Array.isArray(regexData)).toBe(true);
  });

  test('each item in data.json should have the required fields', () => {
    regexData.forEach(item => {
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('title');
      expect(item).toHaveProperty('tagline');
      expect(item).toHaveProperty('description');
      expect(item).toHaveProperty('regex');
      expect(item).toHaveProperty('flag');
      expect(item).toHaveProperty('matchText');
      expect(item).toHaveProperty('cheatRegex');
      expect(item).toHaveProperty('embedHeight');
      expect(item).toHaveProperty('tags');
    });
  });

  test('required fields should have the correct types', () => {
    regexData.forEach(item => {
      expect(typeof item.id).toBe('string');
      expect(typeof item.title).toBe('string');
      expect(typeof item.tagline).toBe('string');
      expect(typeof item.description).toBe('string');
      expect(typeof item.regex).toBe('string');
      expect(typeof item.flag).toBe('string');
      expect(Array.isArray(item.matchText)).toBe(true);
      expect(Array.isArray(item.cheatRegex)).toBe(true);
      expect(typeof item.embedHeight).toBe('number');
      expect(Array.isArray(item.tags)).toBe(true);
    });
  });

  test('regex strings should be valid regular expressions', () => {
    regexData.forEach(item => {
      expect(() => new RegExp(item.regex, item.flag)).not.toThrow();
    });
  });

  test('ids should be unique', () => {
    const ids = regexData.map(item => item.id);
    const uniqueIds = [...new Set(ids)];
    expect(ids.length).toBe(uniqueIds.length);
  });
});
