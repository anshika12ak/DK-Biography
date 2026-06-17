import { person } from './data/siteData';

test('keeps the biography identity configured', () => {
  expect(person.name).toBe('Dhananjaya Kumar');
  expect(person.role).toBe('Founder and Chairman');
});
