// ❌ Unused variable
const temp = 123;

// ❌ Function without return type
export function calculate(a, b) {
  return a + b;
}

// ❌ Deep nesting (code smell)
export function complex(x: number) {
  if (x > 0) {
    if (x > 10) {
      if (x > 100) {
        return true;
      }
    }
  }
  return false;
}