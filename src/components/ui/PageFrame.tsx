type PageFrameProps = { title: string; meta: string; nav?: React.ReactNode; children: React.ReactNode };

export function PageFrame({ title, meta, nav, children }: PageFrameProps) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-6 py-4 lg:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 lg:border-b lg:border-line lg:pb-4">
        <div className="hidden gap-6 lg:flex">
          <h1 className="label-index !text-action">{title}</h1>
          <p className="label">{meta}</p>
        </div>
        {nav}
      </div>
      {children}
    </div>
  );
}
