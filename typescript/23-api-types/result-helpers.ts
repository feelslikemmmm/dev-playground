type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

export const Ok = <T,>(value: T): Result<T, never> => ({ ok: true, value });
export const Err = <E,>(error: E): Result<never, E> => ({ ok: false, error });

function divide(a: number, b: number): Result<number, string> {
  return b === 0 ? Err('0으로 나눌 수 없음') : Ok(a / b);
}

const r = divide(10, 0);
console.log(r.ok ? r.value : r.error);
