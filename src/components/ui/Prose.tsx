import { Fragment } from 'react';
import { paragraphs } from '@/lib/utils';

/** Merender **tebal** di dalam teks. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        const lines = part.split('\n');
        return (
          <Fragment key={index}>
            {lines.map((line, lineIndex) => (
              <Fragment key={lineIndex}>
                {lineIndex > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </Fragment>
        );
      })}
    </>
  );
}

/**
 * Renderer teks kaya sederhana untuk isi jurnal & halaman legal:
 * paragraf dipisah baris kosong, baris yang diawali "## " menjadi subjudul,
 * dan **teks** menjadi tebal.
 */
export function Prose({
  body,
  className,
  headingLevel = 2,
}: {
  body: string;
  className?: string;
  headingLevel?: 2 | 3;
}) {
  const blocks = paragraphs(body);
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <div className={className}>
      {blocks.map((block, index) => {
        if (block.startsWith('## ')) {
          return (
            <Heading key={index}>
              <Inline text={block.slice(3).trim()} />
            </Heading>
          );
        }
        if (block.startsWith('### ')) {
          return (
            <h3 key={index} className="mt-8 mb-2 font-display text-2xl font-medium text-forest">
              <Inline text={block.slice(4).trim()} />
            </h3>
          );
        }
        return (
          <p key={index}>
            <Inline text={block} />
          </p>
        );
      })}
    </div>
  );
}
