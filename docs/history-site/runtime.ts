// Static JSX factory: this project has no React runtime. Only generated tags are accepted.
declare global {
  namespace JSX {
    interface Element { readonly html: string }
    interface IntrinsicElements { [tag: string]: Record<string, unknown> }
  }
}
export type Markup = JSX.Element;
const tags = new Set("html head meta title link body a header span nav main div p h1 h2 section ul ol li footer".split(" "));
const attrs = new Set("lang href class id rel name content charSet tabIndex aria-label aria-current".split(" "));
const escape = (value: unknown) => String(value).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]!));
export function h(tag: string, props: Record<string, unknown> | null, ...children: unknown[]): Markup {
  if (!tags.has(tag)) throw Error("Unsupported tag: " + tag);
  const attributes = Object.entries(props || {}).map(([key, value]) => {
    if (!attrs.has(key)) throw Error("Unsupported attribute: " + key);
    if (key === "href" && !/^(https:\/\/github\.com\/hslcrb\/hifive-himedia-sangse\/|\.\.?\/|#S\d{2}$|#main$|(?:en|ja)\/$|history\.css$)/.test(String(value))) throw Error("Unsafe link");
    return " " + key.toLowerCase() + '="' + escape(value) + '"';
  }).join("");
  const child = (c: unknown): string => {
    if (c == null || c === false) return "";
    if (Array.isArray(c)) return c.map(child).join("");
    if (typeof c === "object" && "html" in c) return (c as Markup).html;
    return escape(c);
  };
  const inner = children.map(child).join("");
  if (["meta", "link"].includes(tag)) {
    if (inner) throw Error("Void element contains text");
    return { html: "<" + tag + attributes + ">" };
  }
  return { html: "<" + tag + attributes + ">" + inner + "</" + tag + ">" };
}
