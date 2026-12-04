import { expect, it } from 'vitest';
import { flattenLocale } from '../src/common/flatten-locale';

it('flattens nested and dotted keys in catalog order, keeping the last value', () => {
  expect(
    flattenLocale(
      {
        'code.title': 'Earlier',
        code: { title: '标题', empty: '' },
        ['__proto__']: 'Literal key',
      },
      'app.',
    ),
  ).toEqual({
    'app.code.title': '标题',
    'app.code.empty': '',
    'app.__proto__': 'Literal key',
  });
});

it('preserves special property names without modifying the result prototype', () => {
  const entries = flattenLocale({ ['__proto__']: 'Literal key' });
  expect(Object.hasOwn(entries, '__proto__')).toBe(true);
  expect(entries.__proto__).toBe('Literal key');
  expect(Object.getPrototypeOf(entries)).toBe(Object.prototype);
});
