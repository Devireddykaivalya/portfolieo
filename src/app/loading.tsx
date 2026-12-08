export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F6F2]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#DCE7E1] border-t-[#527C70]" />
        <p className="text-xs font-medium tracking-widest uppercase text-[#738091]">
          Loading
        </p>
      </div>
    </div>
  );
}
