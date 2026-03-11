import { describe, it, expect } from 'vitest';
import { where, sort, groupBy, having, query, User } from './main';

describe('lab5', () => {
  const users: User[] = [
    { id: 1, name: "John", surname: "Doe", age: 34, city: "NY" },
    { id: 2, name: "John", surname: "Doe", age: 33, city: "NY" },
    { id: 3, name: "John", surname: "Doe", age: 35, city: "LA" },
    { id: 4, name: "Mike", surname: "Doe", age: 35, city: "LA" },
  ];

  const w = where<User>();
  const s = sort<User>();
  const g = groupBy<User>();
  const h = having<User>();

  it('правильный порядок: where -> groupBy -> having -> sort', () => {
    const pipeline = query(
      w("name", "John"),
      w("surname", "Doe"),
      g("city"),
      h(group => group.items.length > 1),
      s("age")
    );
    expect(pipeline(users)).toBeDefined();
  });

  it('фильтрация и сортировка', () => {
    const result = query(w("name", "John"), w("surname", "Doe"), s("age"))(users);
    expect(result).toEqual([
      { id: 2, name: "John", surname: "Doe", age: 33, city: "NY" },
      { id: 1, name: "John", surname: "Doe", age: 34, city: "NY" },
      { id: 3, name: "John", surname: "Doe", age: 35, city: "LA" },
    ]);
  });

  it('группировка и фильтр групп', () => {
    const result = query(g("city"), h(group => group.items.length > 1))(users);
    expect(result).toHaveLength(2);
  });
});