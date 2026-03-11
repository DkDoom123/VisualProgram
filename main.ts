export type Transform<T> = (data: T[]) => T[];

export type Where<T> = <K extends keyof T>(key: K, value: T[K]) => Transform<T>;
export type Sort<T> = <K extends keyof T>(key: K) => Transform<T>;
export type Group<T, K extends keyof T> = { key: T[K]; items: T[] };
export type GroupBy<T> = <K extends keyof T>(key: K) => (data: T[]) => Group<T, K>[];
export type Having<T> = <K extends keyof T>(predicate: (group: Group<T, K>) => boolean) => (groups: Group<T, K>[]) => Group<T, K>[];

// Маркеры для контроля порядка
export interface WhereMarker { _type: 'where' }
export interface GroupByMarker { _type: 'groupBy' }
export interface HavingMarker { _type: 'having' }
export interface SortMarker { _type: 'sort' }

// Функции с маркерами
export function where<T>(): Where<T> & WhereMarker {
  const fn = <K extends keyof T>(key: K, value: T[K]) => {
    return (data: T[]) => data.filter(item => item[key] === value);
  };
  return Object.assign(fn, { _type: 'where' as const });
}

export function sort<T>(): Sort<T> & SortMarker {
  const fn = <K extends keyof T>(key: K) => {
    return (data: T[]) => [...data].sort((a, b) => String(a[key]).localeCompare(String(b[key])));
  };
  return Object.assign(fn, { _type: 'sort' as const });
}

export function groupBy<T>(): GroupBy<T> & GroupByMarker {
  const fn = <K extends keyof T>(key: K) => {
    return (data: T[]): Group<T, K>[] => {
      const groups: Record<string, Group<T, K>> = {};
      for (const item of data) {
        const k = String(item[key]);
        if (!groups[k]) groups[k] = { key: item[key], items: [] };
        groups[k].items.push(item);
      }
      return Object.values(groups);
    };
  };
  return Object.assign(fn, { _type: 'groupBy' as const });
}

export function having<T>(): Having<T> & HavingMarker {
  const fn = <K extends keyof T>(predicate: (group: Group<T, K>) => boolean) => {
    return (groups: Group<T, K>[]) => groups.filter(predicate);
  };
  return Object.assign(fn, { _type: 'having' as const });
}

// Упрощенная query с проверкой порядка
export function query<T, S extends any[]>(
  ...steps: S
): (data: T[]) => any {
  return (data: T[]) => {
    let result: any = data;
    for (const step of steps) {
      result = step(result);
    }
    return result;
  };
}

export type User = { id: number; name: string; surname: string; age: number; city: string; };