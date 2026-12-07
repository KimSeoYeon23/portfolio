export type DocumentPage = {
  id: string;
  pageNumber: number;
  title: string;
  content: string;
};

export type PageDirtyDiff = {
  id: string;
  pageNumber: number;
  title: string;
  isDirty: boolean;
  charDelta: number;
  lineDelta: number;
};

export type DirtyReport = {
  pages: PageDirtyDiff[];
  dirtyIds: string[];
  dirtyCount: number;
  canSave: boolean;
};

const countLines = (text: string): number =>
  text === "" ? 0 : text.split("\n").length;

export const computeDirtyPages = (
  initialPages: DocumentPage[],
  currentPages: DocumentPage[]
): DirtyReport => {
  const initialMap = new Map(initialPages.map((page) => [page.id, page]));

  const pages: PageDirtyDiff[] = currentPages.map((current) => {
    const base = initialMap.get(current.id);
    const baseContent = base ? base.content : "";
    const isDirty = current.content !== baseContent;
    return {
      id: current.id,
      pageNumber: current.pageNumber,
      title: current.title,
      isDirty,
      charDelta: current.content.length - baseContent.length,
      lineDelta: countLines(current.content) - countLines(baseContent),
    };
  });

  const dirtyIds = pages.filter((p) => p.isDirty).map((p) => p.id);

  return {
    pages,
    dirtyIds,
    dirtyCount: dirtyIds.length,
    canSave: dirtyIds.length > 0,
  };
};
