import { describe, it, expectTypeOf } from 'vitest';
import { DeepReadonly, PickedByType, EventHandlers } from './main';

  describe('DeepReadonly', () => {
    it('делает все свойства readonly рекурсивно', () => {
      type User = {
        name: string;
        age: number;
        address: {
          city: string;
          street: string;
        };
      };
      
      type ReadonlyUser = DeepReadonly<User>;
      
      expectTypeOf<ReadonlyUser>().toMatchTypeOf<{
        readonly name: string;
        readonly age: number;
        readonly address: {
          readonly city: string;
          readonly street: string;
        };
      }>();
    });
  });

  describe('PickedByType', () => {
    it('выбирает только свойства строкового типа', () => {
      type User = {
        name: string;
        age: number;
        city: string;
        id: number;
      };
      
      type StringProps = PickedByType<User, string>;
      
      expectTypeOf<StringProps>().toMatchTypeOf<{
        name: string;
        city: string;
      }>();
    });

    it('выбирает только свойства числового типа', () => {
      type User = {
        name: string;
        age: number;
        city: string;
        id: number;
      };
      
      type NumberProps = PickedByType<User, number>;
      
      expectTypeOf<NumberProps>().toMatchTypeOf<{
        age: number;
        id: number;
      }>();
    });
  });

  describe('EventHandlers', () => {
    it('создает обработчики событий', () => {
      type Events = {
        click: string;
        submit: number;
        change: boolean;
      };
      
      type Handlers = EventHandlers<Events>;
      
      expectTypeOf<Handlers>().toMatchTypeOf<{
        onClick: (event: string) => void;
        onSubmit: (event: number) => void;
        onChange: (event: boolean) => void;
      }>();
    });
  });