import type { Product } from "@/lib/products";
import { productCopy, type ProductCopy } from "@/lib/product-copy";

function List({ heading, items }: { heading: string; items: string[] }) {
  return (
    <>
      <h3 className="mt-6 font-semibold text-slate-800">{heading}</h3>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

function OwnCopy({ copy }: { copy: ProductCopy }) {
  return (
    <div className="mt-6 max-w-3xl text-base leading-relaxed text-slate-700">
      {copy.intro.map((text) => (
        <p key={text} className="mb-4">
          {text}
        </p>
      ))}
      <List heading="Features" items={copy.features} />
      {copy.inBox && <List heading="In the box" items={copy.inBox} />}
    </div>
  );
}

/** "Description" tab: our own wording where we have it, otherwise the stored description. */
export function ProductDescription({ product }: { product: Product }) {
  const copy = productCopy(product.id);
  if (!copy && !product.description_html) return null;

  return (
    <section className="mt-16">
      <div className="border-t-[3px] border-blue-600 sm:border-t sm:border-slate-200">
        <h2 className="inline-block pt-3 sm:-mt-px sm:border-t-2 sm:border-blue-600 pr-6 text-base font-bold text-slate-700">
          Description
        </h2>
      </div>
      {copy ? (
        <OwnCopy copy={copy} />
      ) : (
        /* Content is our own scraped product data, not user input. */
        <div
          className="product-description mt-6 text-base leading-relaxed text-slate-700"
          dangerouslySetInnerHTML={{ __html: product.description_html ?? "" }}
        />
      )}
    </section>
  );
}
