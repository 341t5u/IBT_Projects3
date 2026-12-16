import SignInForm from "@/components/SignInForm";
export const metadata = { title: "Sign in" };
export default async function SignInPage({ searchParams }) {
  const params = await searchParams;
  const next = typeof params?.next === "string" ? params.next : "/";
  return (
    <main>
      <h1>Sign in</h1>
      <p className="muted">
        Demo accounts: customer / customer123 or staff / staff123.
      </p>
      <SignInForm nextPath={next} />
    </main>
  );
}
