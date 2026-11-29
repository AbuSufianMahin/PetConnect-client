// A template remounts on every navigation, so each auth page rises in once, also when switching.
export default function AuthTemplate({ children }: { children: React.ReactNode }) {
  return <div className="animate-rise">{children}</div>;
}
