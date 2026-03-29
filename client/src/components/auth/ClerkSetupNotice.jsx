export default function ClerkSetupNotice({
  title = "Clerk auth needs your API keys",
  description = "Add the Clerk keys below, restart the client and server, and the embedded login will work on this page.",
}) {
  const envEntries = [
    {
      file: "client/.env",
      values: [
        "VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key",
      ],
    },
    {
      file: "server/.env",
      values: [
        "CLERK_SECRET_KEY=sk_test_your_clerk_secret_key",
        "CLERK_JWT_KEY=your_clerk_jwt_verification_key_optional",
      ],
    },
  ];

  return (
    <div className="space-y-4 rounded-[1.75rem] border border-amber-200/70 bg-amber-50/90 p-5 text-left shadow-[0_24px_45px_-32px_rgba(217,119,6,0.34)] backdrop-blur-sm dark:border-amber-500/20 dark:bg-amber-500/10 dark:shadow-[0_24px_45px_-32px_rgba(251,191,36,0.22)]">
      <div>
        <h2 className="text-lg font-semibold text-amber-900 dark:text-amber-100">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-amber-800/90 dark:text-amber-100/82">
          {description}
        </p>
      </div>

      <div className="space-y-3">
        {envEntries.map((entry) => (
          <div
            key={entry.file}
            className="rounded-2xl border border-amber-200/70 bg-white/80 p-4 dark:border-amber-500/20 dark:bg-slate-950/30"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200/85">
              {entry.file}
            </p>
            <div className="mt-3 space-y-2">
              {entry.values.map((value) => (
                <code
                  key={value}
                  className="block overflow-x-auto rounded-xl bg-slate-950 px-3 py-2 text-xs text-emerald-200"
                >
                  {value}
                </code>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
