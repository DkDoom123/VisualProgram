export type Transform<T> = (data: T[]) => T[];

export type Where<T> = <K extends keyof T>(key: K, value: T[K]) => Transform<T>;

export type Sort<T> = <K extends keyof T>(key: K) => Transform<T>;

export type Group<T, K extends keyof T> = {
  key: T[K];
  items: T[];
};

export type GroupBy<T> = <K extends keyof T>(key: K) => (data: T[]) => Group<T, K>[];

export type GroupTransform<T, K extends keyof T> = (groups: Group<T, K>[]) => Group<T, K>[];

export type Having<T> = <K extends keyof T>(predicate: (group: Group<T, K>) => boolean) => GroupTransform<T, K>;

// Функции для создания шагов
export function where<T>(): Where<T> {
  return <K extends keyof T>(key: K, value: T[K]) => {
    return (data: T[]) => data.filter(item => item[key] === value);
  };
}

export function sort<T>(): Sort<T> {
  return <K extends keyof T>(key: K) => {
    return (data: T[]) => {
      return [...data].sort((a, b) => {
        const av = a[key];
        const bv = b[key];
        if (av < bv) return -1;
        if (av > bv) return 1;
        return 0;
      });
    };
  };
}

export function groupBy<T>(): GroupBy<T> {
  return <K extends keyof T>(key: K) => {
    return (data: T[]): Group<T, K>[] => {
      const groupsMap = new Map<T[K], T[]>();
      
      for (const item of data) {
        const keyValue = item[key];
        if (!groupsMap.has(keyValue)) {
          groupsMap.set(keyValue, []);
        }
        groupsMap.get(keyValue)!.push(item);
      }
      
      const result: Group<T, K>[] = [];
      groupsMap.forEach((items, keyValue) => {
        result.push({ key: keyValue, items });
      });
      
      return result;
    };
  };
}

export function having<T>(): Having<T> {
  return <K extends keyof T>(predicate: (group: Group<T, K>) => boolean) => {
    return (groups: Group<T, K>[]) => groups.filter(predicate);
  };
}

// Функция query
export function query<T>(...steps: Function[]): (data: T[]) => any {
  return (data: T[]) => {
    let result: any = data;
    for (const step of steps) {
      result = step(result);
    }
    return result;
  };
}

export type User = {
  id: number;
  name: string;
  surname: string;
  age: number;
  city: string;
};