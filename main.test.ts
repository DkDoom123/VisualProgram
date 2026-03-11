import { describe, it, expect } from 'vitest';
import {
  where,
  sort,
  groupBy,
  having,
  query,
  User
} from './main';

describe('query function tests', () => {
  const users: User[] = [
    { id: 1, name: "John", surname: "Doe", age: 34, city: "NY" },
    { id: 2, name: "John", surname: "Doe", age: 33, city: "NY" },
    { id: 3, name: "John", surname: "Doe", age: 35, city: "LA" },
    { id: 4, name: "Mike", surname: "Doe", age: 35, city: "LA" },
    { id: 5, name: "Anna", surname: "Smith", age: 28, city: "NY" },
  ];

  const w = where<User>();
  const s = sort<User>();
  const gb = groupBy<User>();
  const h = having<User>();

  it('фильтрация и сортировка (пример из задания)', () => {
    const search = query(
      w("name", "John"),
      w("surname", "Doe"),
      s("age")
    );
    
    const result = search(users);
    
    expect(result).toEqual([
      { id: 2, name: "John", surname: "Doe", age: 33, city: "NY" },
      { id: 1, name: "John", surname: "Doe", age: 34, city: "NY" },
      { id: 3, name: "John", surname: "Doe", age: 35, city: "LA" },
    ]);
  });

  it('группировка и фильтр по группам', () => {
    const groupAndFilter = query(
      gb("city"),
      h((group) => group.items.length > 1)
    );
    
    const grouped = groupAndFilter(users);
    
    expect(grouped).toHaveLength(2);
    expect(grouped[0].key).toBe("NY");
    expect(grouped[0].items).toHaveLength(3);
    expect(grouped[1].key).toBe("LA");
    expect(grouped[1].items).toHaveLength(2);
  });

  it('комбинированный конвейер', () => {
    const pipeline = query(
      w("surname", "Doe"),
      gb("city"),
      h((group) => group.items.some((u) => u.age > 34))
    );
    
    const res = pipeline(users);
    
    expect(res).toEqual([
      {
        key: "LA",
        items: [
          { id: 3, name: "John", surname: "Doe", age: 35, city: "LA" },
          { id: 4, name: "Mike", surname: "Doe", age: 35, city: "LA" }
        ]
      }
    ]);
  });

  it('query с пустым списком шагов', () => {
    const emptyQuery = query();
    const result = emptyQuery(users);
    expect(result).toEqual(users);
  });

  it('query с одним шагом where', () => {
    const filterByName = query(w("name", "John"));
    const result = filterByName(users);
    
    expect(result).toHaveLength(3);
    expect(result.every((u: User) => u.name === "John")).toBe(true);
  });

  it('query с одним шагом sort', () => {
    const sortByAge = query(s("age"));
    const result = sortByAge(users);
    
    expect(result[0].age).toBe(28);
    expect(result[1].age).toBe(33);
    expect(result[2].age).toBe(34);
    expect(result[3].age).toBe(35);
    expect(result[4].age).toBe(35);
  });

  it('query с одним шагом groupBy', () => {
    const groupByCity = query(gb("city"));
    const result = groupByCity(users);
    
    expect(result).toHaveLength(2);
    const nyGroup = result.find((g: any) => g.key === "NY");
    const laGroup = result.find((g: any) => g.key === "LA");
    expect(nyGroup?.items).toHaveLength(3);
    expect(laGroup?.items).toHaveLength(2);
  });

  it('query с groupBy и having', () => {
    const pipeline = query(
      gb("city"),
      h((group) => group.items.length === 2)
    );
    
    const result = pipeline(users);
    
    expect(result).toHaveLength(1);
    expect(result[0].key).toBe("LA");
  });

  it('query с where, groupBy и having', () => {
    const pipeline = query(
      w("surname", "Doe"),
      gb("city"),
      h((group) => group.items.length > 1)
    );
    
    const result = pipeline(users);
    
    expect(result).toHaveLength(2);
    expect(result[0].key).toBe("NY");
    expect(result[1].key).toBe("LA");
  });

  it('having с предикатом, который отбрасывает все группы', () => {
    const pipeline = query(
      gb("city"),
      h((group) => group.items.length > 10)
    );
    
    const result = pipeline(users);
    expect(result).toEqual([]);
  });
});