type Props = {
  user: { name: string } | null | undefined;
};

export default function UnsafeComponent({ user }: Props) {
  // ✔ Optional chaining ignored
  return <div>{user?.name?.toUpperCase()}</div>;
}