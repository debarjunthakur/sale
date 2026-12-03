"""Render the documentation graphs for the Say Less docs site.

Every number plotted here is measured from the Say Less compiler checkout at
run time, so the figures on the site can never drift away from the code they
describe. The script refuses to guess: if it cannot find a checkout it exits
with instructions instead of drawing invented data.

Usage
-----
    sale install
    python tools/gen_graphs.py
    python tools/gen_graphs.py --repo C:/path/to/say_less
    python tools/gen_graphs.py --out public/img

matplotlib arrives through the inbuilt Say Less installer, declared in
sale.toml as pip:matplotlib.
"""

from __future__ import annotations

import argparse
import os
import re
import sys
from pathlib import Path

try:
    import matplotlib

    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib.patches import FancyArrowPatch, FancyBboxPatch
except ImportError:
    sys.exit(
        "matplotlib is missing. Install it with the Say Less installer:\n"
        "    sale install\n"
        "pip:matplotlib is declared in sale.toml."
    )

ACCENT = "#0070f3"
WARM = "#f5a623"
COOL = "#7928ca"
GREEN = "#17a34a"
RED = "#e5484d"

THEMES = {
    "light": {
        "bg": "#ffffff", "panel": "#fafafa", "fg": "#0a0a0a",
        "muted": "#8f8f8f", "grid": "#eaeaea", "edge": "#eaeaea",
    },
    "dark": {
        "bg": "#0a0a0a", "panel": "#141414", "fg": "#ededed",
        "muted": "#7d7d7d", "grid": "#1f1f1f", "edge": "#262626",
    },
}

PACKAGES = [
    ("cmd/sale", "CLI"),
    ("internal/eval", "Interpreter"),
    ("internal/parser", "Parser"),
    ("internal/lexer", "Lexer"),
    ("internal/web", "Web compiler"),
]

DPI = 200


def new_figure(theme, figsize):
    t = THEMES[theme]
    fig, ax = plt.subplots(figsize=figsize, dpi=DPI)
    fig.patch.set_facecolor(t["bg"])
    ax.set_facecolor(t["bg"])
    return fig, ax, t


def strip_axes(ax, t, grid_axis="y"):
    for side in ("top", "right", "left"):
        ax.spines[side].set_visible(False)
    ax.spines["bottom"].set_color(t["edge"])
    ax.set_axisbelow(True)
    getattr(ax, grid_axis + "axis").grid(True, color=t["grid"])
    ax.tick_params(colors=t["muted"], length=0)


def save(fig, out_dir, name, theme):
    path = out_dir / f"{name}-{theme}.png"
    fig.savefig(path, facecolor=fig.get_facecolor(), bbox_inches="tight", pad_inches=0.3)
    plt.close(fig)
    print(f"  {path}")


def relabel_legend(ax, t, loc):
    legend = ax.legend(frameon=False, fontsize=9, loc=loc)
    for text in legend.get_texts():
        text.set_color(t["muted"])


def count_lines(path):
    if not path.is_file():
        return 0
    with path.open("r", encoding="utf-8", errors="replace") as handle:
        return sum(1 for _ in handle)


def read(path):
    if not path.is_file():
        return ""
    return path.read_text(encoding="utf-8", errors="replace")


def measure_surface(repo):
    production, tests = [], []
    for rel, _ in PACKAGES:
        folder = repo / rel
        prod = test = 0
        if folder.is_dir():
            for go in folder.rglob("*.go"):
                if go.name.endswith("_test.go"):
                    test += count_lines(go)
                else:
                    prod += count_lines(go)
        production.append(prod)
        tests.append(test)
    return production, tests


def brace_body(text, start):
    """Return the text between the braces that begin at or after `start`."""
    depth, index = 0, start
    while index < len(text):
        if text[index] == "{":
            depth += 1
            if depth == 1:
                start = index + 1
        elif text[index] == "}":
            depth -= 1
            if depth == 0:
                return text[start:index]
        index += 1
    return ""


def measure_stdlib(repo):
    text = read(repo / "internal" / "eval" / "builtins.go")
    if not text:
        return [], 0
    modules = []
    pattern = r'env\.Define\("(\w+)",\s*Value\{[^{}]*?"module"[^{}]*?makeMap\(map\[string\]Value\{'
    for match in re.finditer(pattern, text):
        members = len(re.findall(r'"\w+"\s*:', brace_body(text, match.end() - 1)))
        if members:
            modules.append((match.group(1), members))
    free = set(re.findall(r'env\.Define\("([a-z_]+)",\s*Value\{Type:\s*"builtin"', text))
    return sorted(modules), len(free)


def measure_corpus(repo):
    rows = []
    for sl in sorted((repo / "tests").glob("*.sl")):
        text = sl.read_text(encoding="utf-8", errors="replace")
        rows.append((
            sl.stem.replace("_test", ""),
            len(re.findall(r"(?m)^test\s", text)),
            len(re.findall(r"(?m)^\s+assert\s", text)),
        ))
    return rows


def measure_vocabulary(repo):
    def count_map(text, name, kind):
        block = re.search(rf"var {name}\s*=\s*map\[string\]{kind}\{{(.*?)\n\}}", text, re.S)
        return len(re.findall(r'"[\w-]+"\s*:', block.group(1))) if block else 0

    keywords = count_map(read(repo / "internal" / "lexer" / "lexer.go"), "keywords", "TokenType")
    tags = count_map(read(repo / "internal" / "parser" / "parser.go"), "htmlTags", "bool")
    ir_text = read(repo / "internal" / "web" / "ir.go")
    ir_nodes = len(re.findall(r"func \(\w+ \*\w+\) IRType\(\)", ir_text))
    return keywords, tags, ir_nodes


def chart_surface(out, production, tests):
    labels = [label for _, label in PACKAGES]
    for theme in THEMES:
        fig, ax, t = new_figure(theme, (7.6, 3.4))
        y = list(range(len(labels)))
        ax.barh(y, production, color=ACCENT, height=0.56, zorder=3, label="production")
        ax.barh(y, tests, left=production, color=WARM, height=0.56, zorder=3, label="tests")
        for index, prod in enumerate(production):
            ax.text(prod + tests[index] + 55, index, f"{prod:,}", va="center",
                    color=t["fg"], fontsize=9.5, fontweight="bold")
        ax.set_yticks(y)
        ax.set_yticklabels(labels, color=t["fg"], fontsize=10)
        ax.invert_yaxis()
        ax.set_xlabel("lines of Go", color=t["muted"], fontsize=9)
        strip_axes(ax, t, "x")
        relabel_legend(ax, t, "lower right")
        save(fig, out, "surface", theme)


def chart_stdlib(out, modules, free_count):
    if not modules:
        return
    names = [n for n, _ in modules]
    counts = [c for _, c in modules]
    palette = [ACCENT, COOL, GREEN, WARM, RED, "#666666", "#0a0a0a"]
    for theme in THEMES:
        fig, ax, t = new_figure(theme, (7.0, 3.2))
        bars = ax.bar(names, counts, color=palette[:len(names)], width=0.54, zorder=3)
        for bar, count in zip(bars, counts):
            ax.text(bar.get_x() + bar.get_width() / 2, count + 0.3, str(count),
                    ha="center", color=t["fg"], fontsize=10.5, fontweight="bold")
        ax.set_ylabel("members exposed", color=t["muted"], fontsize=9)
        ax.set_title(f"built-in modules, plus {free_count} free functions",
                     color=t["fg"], fontsize=10.5, loc="left", pad=12)
        strip_axes(ax, t)
        save(fig, out, "stdlib", theme)


def chart_corpus(out, rows):
    if not rows:
        return
    labels = [r[0] for r in rows]
    x = list(range(len(labels)))
    width = 0.36
    for theme in THEMES:
        fig, ax, t = new_figure(theme, (6.6, 3.1))
        ax.bar([i - width / 2 for i in x], [r[1] for r in rows], width,
               color=ACCENT, zorder=3, label="test blocks")
        ax.bar([i + width / 2 for i in x], [r[2] for r in rows], width,
               color=COOL, zorder=3, label="assertions")
        ax.set_xticks(x)
        ax.set_xticklabels(labels, color=t["fg"], fontsize=10)
        ax.set_ylabel("count", color=t["muted"], fontsize=9)
        strip_axes(ax, t)
        relabel_legend(ax, t, "upper left")
        save(fig, out, "corpus", theme)


def chart_vocabulary(out, keywords, tags, ir_nodes):
    labels = ["HTML tags\nin the parser", "web IR\nnode types", "language\nkeywords"]
    values = [tags, ir_nodes, keywords]
    if not any(values):
        return
    for theme in THEMES:
        fig, ax, t = new_figure(theme, (6.6, 2.8))
        bars = ax.barh(labels, values, color=[WARM, COOL, ACCENT],
                       height=0.48, zorder=3)
        for bar, value in zip(bars, values):
            ax.text(value + max(values) * 0.03, bar.get_y() + bar.get_height() / 2,
                    str(value), va="center", color=t["fg"], fontsize=11,
                    fontweight="bold")
        ax.set_xlim(0, max(values) * 1.3)
        ax.set_xlabel("declared entries", color=t["muted"], fontsize=9)
        ax.tick_params(axis="y", colors=t["fg"], labelsize=9.5)
        strip_axes(ax, t, "x")
        save(fig, out, "vocabulary", theme)


def chart_pipeline(out):
    for theme in THEMES:
        t = THEMES[theme]
        fig, ax = plt.subplots(figsize=(8.2, 3.8), dpi=DPI)
        fig.patch.set_facecolor(t["bg"])
        ax.set_facecolor(t["bg"])
        ax.set_xlim(0, 10)
        ax.set_ylim(0, 5)
        ax.axis("off")

        def box(x, y, w, h, label, style="panel", size=9.5):
            face = t["panel"] if style == "panel" else "none"
            edge = t["edge"] if style == "panel" else style
            ax.add_patch(FancyBboxPatch(
                (x, y), w, h,
                boxstyle="round,pad=0.04,rounding_size=0.12",
                linewidth=1.1, edgecolor=edge, facecolor=face, zorder=3))
            ax.text(x + w / 2, y + h / 2, label, ha="center", va="center",
                    color=t["fg"] if style == "panel" else "#ffffff",
                    fontsize=size, fontweight="bold", zorder=4, linespacing=1.6)

        def arrow(x1, y1, x2, y2):
            ax.add_patch(FancyArrowPatch(
                (x1, y1), (x2, y2), arrowstyle="-|>", mutation_scale=11,
                linewidth=1.1, color=t["muted"], zorder=2))

        box(0.1, 2.0, 1.8, 0.95, "source\n*.sl")
        box(2.3, 2.0, 1.6, 0.95, "lexer\ntokens")
        box(4.3, 2.0, 1.6, 0.95, "parser\nAST")
        arrow(1.92, 2.47, 2.27, 2.47)
        arrow(3.92, 2.47, 4.27, 2.47)
        ax.text(5.15, 3.3, "one front end, two back ends", color=t["muted"], fontsize=8.6)

        box(6.4, 2.95, 1.85, 0.95, "tree-walking\nevaluator", ACCENT)
        arrow(5.92, 2.62, 6.37, 3.32)
        box(8.65, 2.95, 1.25, 0.95, "result")
        arrow(8.28, 3.42, 8.62, 3.42)

        box(6.4, 0.7, 1.85, 0.95, "web compiler\nIR", COOL)
        arrow(5.92, 2.32, 6.37, 1.32)
        box(8.65, 0.7, 1.25, 0.95, "HTML\nCSS  JS")
        arrow(8.28, 1.17, 8.62, 1.17)

        ax.text(0.1, 0.22,
                "Neography is the notation. The interpreter runs the AST today; "
                "the compiler pipeline is Phase 2.",
                color=t["muted"], fontsize=8.2)
        save(fig, out, "pipeline", theme)


def find_repo(explicit):
    here = Path(__file__).resolve().parent.parent
    candidates = [explicit, os.environ.get("SAYLESS_REPO"),
                  here.parent / "say_less", here / "say_less",
                  here.parent.parent / "say_less"]
    for candidate in candidates:
        if not candidate:
            continue
        path = Path(candidate)
        if (path / "internal" / "lexer" / "lexer.go").is_file():
            return path.resolve()
    return None


def main():
    ap = argparse.ArgumentParser(description="Render Say Less documentation graphs.")
    ap.add_argument("--repo", help="path to the say_less compiler checkout")
    ap.add_argument("--out", default="public/img", help="output directory")
    args = ap.parse_args()

    repo = find_repo(args.repo)
    if repo is None:
        print("compiler checkout not found.")
        print("pass --repo <path to say_less> so the charts use measured numbers.")
        return 1

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)

    production, tests = measure_surface(repo)
    modules, free = measure_stdlib(repo)
    corpus = measure_corpus(repo)
    keywords, tags, ir_nodes = measure_vocabulary(repo)

    print(f"measured {repo}")
    print(f"  packages : {sum(production):,} production / {sum(tests):,} test lines")
    print(f"  stdlib   : {len(modules)} modules, {free} free functions")
    print(f"  corpus   : {sum(r[1] for r in corpus)} test blocks, "
          f"{sum(r[2] for r in corpus)} assertions")
    print(f"  language : {keywords} keywords, {tags} HTML tags, {ir_nodes} IR nodes")

    print("rendering")
    chart_pipeline(out)
    chart_surface(out, production, tests)
    chart_stdlib(out, modules, free)
    chart_corpus(out, corpus)
    chart_vocabulary(out, keywords, tags, ir_nodes)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
