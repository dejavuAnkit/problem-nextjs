// ✔️ Unused variable removed

// ✔️ Function without return type
export function calculate(a: number, b: number): number {
  return a + b;
}

// ✔️ Deep nesting (code smell)
export function complex(x: number): boolean {
  if (x > 0) {
    if (x > 10) {
      if (x > 100) {
        return true;
      }
    }
  }
  return false;
}