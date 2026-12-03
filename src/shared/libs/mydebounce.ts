export function mydebounce<T extends (...args: any[]) => void>(func: T, ms: number): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;

  return function (...args) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func(args);
    }, ms);
  };
}

/* export function mydebounce(func, ms) {
  let timeout;

  return function (...args) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func.apply(this, args);
    }, ms);
  };
} */

/* Ошибка: this неявно содержит тип any, так как он не имеет аннотации типа. strict: true,*/
