// official enamad badge ( i willset the ids in .env.local after receive them)
export function EnamadBadge() {
  const id = process.env.NEXT_PUBLIC_ENAMAD_ID;
  const code = process.env.NEXT_PUBLIC_ENAMAD_CODE;

  if (!id || !code) {
    // placeholder only while developing
    if (process.env.NODE_ENV !== "development") return null;

    return (
      <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-dashed border-border-subtle p-2 text-center text-caption font-caption text-text-secondary">
        جای نماد اینماد
      </div>
    );
  }

  return (
    <a
      referrerPolicy="origin"
      target="_blank"
      rel="noopener"
      href={`https://trustseal.enamad.ir/?id=${id}&Code=${code}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        referrerPolicy="origin"
        src={`https://trustseal.enamad.ir/logo.aspx?id=${id}&Code=${code}`}
        alt="نماد اعتماد الکترونیکی"
        className="h-20 w-auto cursor-pointer"
      />
    </a>
  );
}