export type EmailImageMode = "base64" | "s3_cid";

export type EmailPreviewResult = {
  mode: EmailImageMode;
  imageCount: number;
  htmlSnippet: string;
  payloadLabel: string;
  payloadBytes: number;
  statusLabel: string;
  warnings: string[];
};

const BASE64_SAMPLE_PREFIX =
  "iVBORw0KGgoAAAANSUhEUgAAB4AAAAQ4CAYAAADo08FDAAAACXBIWXM...";

export const buildEmailPreview = (
  mode: EmailImageMode,
  imageCount: number
): EmailPreviewResult => {
  const safeCount = Math.max(1, Math.min(3, Math.round(imageCount)));
  const indexes = Array.from({ length: safeCount }, (_, idx) => idx + 1);

  if (mode === "base64") {
    const tags = indexes
      .map(
        (n) =>
          `<img src="data:image/png;base64,${BASE64_SAMPLE_PREFIX}" alt="첨부 ${n}" />`
      )
      .join("\n");
    const payloadBytes = safeCount * 240 * 1024;
    return {
      mode,
      imageCount: safeCount,
      htmlSnippet: `<div class="voc-reply">\n  <p>NovaShop 주문 문의 답변입니다.</p>\n${tags}\n</div>`,
      payloadLabel: `약 ${safeCount * 240} KB (HTML 인라인)`,
      payloadBytes,
      statusLabel: "LLM 토큰 과소비 · Gmail/Outlook 엑박 위험",
      warnings: [
        "Base64 문자열이 LLM 프롬프트·이메일 HTML에 그대로 포함됨",
        "일부 메일 클라이언트에서 data: URI 차단으로 이미지 엑박 발생",
      ],
    };
  }

  const tags = indexes
    .map(
      (n) =>
        `<img src="cid:voc-img-0${n}@novashop.mock" alt="첨부 ${n}" /> <!-- S3: s3://mock-assets/voc/0${n}.png -->`
    )
    .join("\n");
  const payloadBytes = safeCount * 68;
  return {
    mode,
    imageCount: safeCount,
    htmlSnippet: `<div class="voc-reply">\n  <p>NovaShop 주문 문의 답변입니다.</p>\n${tags}\n</div>`,
    payloadLabel: `${payloadBytes} B (CID 참조만 포함)`,
    payloadBytes,
    statusLabel: "본문 경량화 · 이메일 클라이언트 호환 · 20MB FormData 전송",
    warnings: [],
  };
};
