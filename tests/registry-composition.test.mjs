/**
 * The registry has one component per job. A block that draws its own button
 * or a second copy of a component drifts from the real one, so:
 *
 *  - a composed file renders the library's Button, Input, Textarea, Select
 *    and FieldLabel, never the raw element, unless it is listed below with
 *    the reason,
 *  - a component name is defined in one file. The Radix and Base UI flavors
 *    of a primitive are the same component, as are the hover variants.
 *
 * Adding an entry here is a decision: say why the primitive does not fit.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = new URL("..", import.meta.url).pathname;

const files = readdirSync(join(ROOT, "registry"), { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".tsx"))
  .map((entry) => relative(ROOT, join(entry.parentPath, entry.name)));

const read = (file) => readFileSync(join(ROOT, file), "utf-8");
const withoutComments = (source) =>
  source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "$1");

/** Raw control count per file, with why each one is not a primitive. */
const RAW_CONTROLS = {
  // Blocks
  "registry/blocks/data-table-view-tabs.tsx": [1, "the tab's name, edited in place in the tab's own type"],
  "registry/blocks/form-fields.tsx": [1, "a hidden input that carries the value into the form"],
  "registry/blocks/list-detail.tsx": [1, "a whole row that opens its detail"],
  "registry/blocks/marketing-cta.tsx": [2, "the landing page's own buttons, on its own size scale"],
  "registry/blocks/org-chart.tsx": [1, "a person's name that opens their node"],
  "registry/blocks/org-tree.tsx": [1, "a whole row that opens its branch"],
  // The primitives these elements belong to
  "registry/default/field.tsx": [1, "FieldLabel itself"],
  "registry/default/input.tsx": [2, "Input itself and its steppers"],
  "registry/default/textarea.tsx": [1, "Textarea itself"],
  // Parts with an anatomy no primitive has
  "registry/default/ask-user-questions.tsx": [2, "answers that grow inside an option row"],
  "registry/default/breadcrumb.tsx": [1, "a step of the trail"],
  "registry/default/calendar.tsx": [1, "a day"],
  "registry/default/card.tsx": [1, "the invisible target stretched over the card"],
  "registry/default/carousel-dots.tsx": [1, "a dot"],
  "registry/default/color-picker.tsx": [4, "swatches and value segments"],
  "registry/default/command-menu.tsx": [1, "the palette's borderless search line"],
  "registry/default/context-menu.tsx": [1, "the hidden anchor at the pointer"],
  "registry/default/data-table.tsx": [16, "cell editors, filter chip segments, row handles and hidden menu anchors"],
  "registry/default/date-picker-core.tsx": [6, "date segments"],
  "registry/default/dropdown-search.tsx": [1, "the menu's borderless search line"],
  "registry/default/input-copy.tsx": [1, "the whole field is the button"],
  "registry/default/input-message.tsx": [1, "the message, which grows as it is typed"],
  "registry/default/sidebar-core.tsx": [2, "the peek strip and the resize rail"],
};

/** Names two files define on purpose. */
const SHARED_NAMES = {
  Row: "a private part of each file",
  InputGroup: "form-fields wires the library's own to a form",
  InputField: "form-fields wires the library's own to a form",
  Checkbox: "form-fields wires the library's own to a form",
  SelectItem: "select-field takes its options as items",
};

describe("registry composition", () => {
  const composed = files.filter((file) => /^registry\/(blocks|default)\//.test(file));

  it("renders library controls instead of raw elements", () => {
    const found = {};
    for (const file of composed) {
      const count = withoutComments(read(file)).match(
        /<(?:motion\.)?(?:button|input|textarea|select|label)(?=[\s/>])/g
      )?.length;
      if (count) found[file] = count;
    }
    const allowed = Object.fromEntries(
      Object.entries(RAW_CONTROLS).map(([file, [count]]) => [file, count])
    );
    expect(
      found,
      "Use Button, Input, Textarea, Select or FieldLabel, or add the reason to RAW_CONTROLS"
    ).toEqual(allowed);
  });

  it("defines each component in one file", () => {
    const owners = new Map();
    for (const file of files) {
      if (/^registry\/(base|standard)\//.test(file)) continue;
      const names = read(file).matchAll(
        /^(?:export )?(?:function|const) ([A-Z][a-z]\w*)(?:\s*=\s*(?:forwardRef|memo)\b|\s*[(<])/gm
      );
      for (const [, name] of names) owners.set(name, new Set([...(owners.get(name) ?? []), file]));
    }
    const repeated = [...owners].filter(([, at]) => at.size > 1).map(([name]) => name);
    expect(repeated.sort(), "Reuse the existing component instead of a second copy").toEqual(
      Object.keys(SHARED_NAMES).sort()
    );
  });
});
