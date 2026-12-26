import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center px-5 lg:px-16">
      <h1 className="wide text-4xl sm:text-6xl">We can&apos;t find that page</h1>
      <p className="mt-4 max-w-md text-lg text-mist">The link may be old, or the listing may have been taken down.</p>
      <Link href="/" className="mt-8 flex min-h-12 items-center bg-white px-6 font-semibold text-ink hover:bg-stone">
        Go to the home page
      </Link>
    </main>
  );
}
