type Props = {
  user: any; // ❌ any type
};

export default function UnsafeComponent({ user }: Props) {
  // ❌ Optional chaining ignored
  return <div>{user.name.toUpperCase()}</div>;
}