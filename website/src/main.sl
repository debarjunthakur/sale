page "/"

    state view = "intro"
    state hits = 0

    link rel "stylesheet" href "/styles/main.css"
    script src "/public/vendor/gsap.min.js"
    script src "/public/vendor/ScrollTrigger.min.js"
    script src "/public/app.js"

    div class "boot"
        div class "boot-inner"
            span class "boot-mark"
            span "compiling say_less.sl"
            span class "boot-bar"
                span "i"

    div class "progress" id "progress"

    header class "topbar"
        a class "brand" href "#intro" title "Say Less home"
            on click
                view = "intro"
            svg class "brand-mark" viewBox "0 0 16 16"
                path d "M8 1.4L15 14.6H1Z"
            span class "brand-name" "Say Less"
            span class "brand-sep" "/"
            span class "brand-sub" "documentation"

        span class "topbar-spacer"

        button class "searchbtn" id "open-search" title "Search the documentation"
            span class "searchbtn-label" "Search the docs"
            span class "kbd" "Ctrl K"

        button class "iconbtn menu-btn" id "menu-btn" title "Toggle navigation"
            svg class "icon" viewBox "0 0 16 16"
                path d "M2 4h12"
                path d "M2 8h12"
                path d "M2 12h12"

        button class "iconbtn theme-toggle" id "theme-btn" title "Toggle colour theme"
            svg class "icon icon-moon" viewBox "0 0 16 16"
                path d "M13.4 9.6A5.9 5.9 0 0 1 6.4 2.6a5.9 5.9 0 1 0 7 7Z"
            svg class "icon icon-sun" viewBox "0 0 16 16"
                path d "M8 4.4a3.6 3.6 0 1 0 0 7.2a3.6 3.6 0 0 0 0-7.2Z"
                path d "M8 1v1.7"
                path d "M8 13.3V15"
                path d "M1 8h1.7"
                path d "M13.3 8H15"
                path d "M2.9 2.9l1.2 1.2"
                path d "M11.9 11.9l1.2 1.2"
                path d "M13.1 2.9l-1.2 1.2"
                path d "M4.1 11.9l-1.2 1.2"

    div class "shell"
        div class "scrim" id "scrim"

        aside class "sidebar" id "sidebar"
            nav class "nav"
                p class "nav-label" "Get started"
                a class "nav-item" href "#intro"
                    on click
                        view = "intro"
                    span class "nav-dot"
                    span "Introduction"
                    span class "nav-num" "01"
                a class "nav-item" href "#install"
                    on click
                        view = "install"
                    span class "nav-dot"
                    span "Installation"
                    span class "nav-num" "02"
                a class "nav-item" href "#first"
                    on click
                        view = "first"
                    span class "nav-dot"
                    span "Your First Program"
                    span class "nav-num" "03"

                p class "nav-label" "Language"
                a class "nav-item" href "#syntax"
                    on click
                        view = "syntax"
                    span class "nav-dot"
                    span "Syntax"
                    span class "nav-num" "04"
                a class "nav-item" href "#lang"
                    on click
                        view = "lang"
                    span class "nav-dot"
                    span "Language Guide"
                    span class "nav-num" "05"
                a class "nav-item" href "#web"
                    on click
                        view = "web"
                    span class "nav-dot"
                    span "Say Less Web"
                    span class "nav-num" "06"

                p class "nav-label" "Compare"
                a class "nav-item" href "#compare"
                    on click
                        view = "compare"
                    span class "nav-dot"
                    span "Similarities"
                    span class "nav-num" "07"
                a class "nav-item" href "#status"
                    on click
                        view = "status"
                    span class "nav-dot"
                    span "Status and Roadmap"
                    span class "nav-num" "08"

                p class "nav-label" "Reference"
                a class "nav-item" href "#arch"
                    on click
                        view = "arch"
                    span class "nav-dot"
                    span "Architecture"
                    span class "nav-num" "09"
                a class "nav-item" href "#cli"
                    on click
                        view = "cli"
                    span class "nav-dot"
                    span "CLI Reference"
                    span class "nav-num" "10"
                a class "nav-item" href "#stdlib"
                    on click
                        view = "stdlib"
                    span class "nav-dot"
                    span "Standard Library"
                    span class "nav-num" "11"
                a class "nav-item" href "#data"
                    on click
                        view = "data"
                    span class "nav-dot"
                    span "Metrics"
                    span class "nav-num" "12"

            div class "sidebar-foot"
                p "Say Less v0.1.0"
                p "Tree-walking interpreter, written in Go with zero external dependencies."

        main class "doc" id "doc"

            if view == "intro"
                div class "page" id "page-intro"

                    div class "hero"
                        div class "hero-glow"
                        div class "hero-grid"
                        div class "hero-inner"
                            span class "eyebrow"
                                span class "eyebrow-dot"
                                span "v0.1.0 - interpreter, stable"
                            h1 class "hero-title" "Build the web. Say less."
                            p class "hero-lede" "Say Less is a general-purpose language with a built-in web compiler. Write .sl files, get HTML, CSS and JavaScript out. No bundler, no framework, no CDN."
                            div class "hero-actions"
                                a class "btn btn-primary" href "#install" "Get started"
                                    on click
                                        view = "install"
                                a class "btn" href "#web" "Web compiler"
                                    on click
                                        view = "web"
                                a class "btn" href "#cli" "CLI reference"
                                    on click
                                        view = "cli"
                            div class "terminal"
                                div class "terminal-bar"
                                    span class "badge" "bash"
                                    span "quick start"
                                pre class "c-bash" 'sale new hello\ncd hello\n\n# src/main.sl\nprint "Hello, World!"\n\nsale run src/main.sl'

                    div class "grid grid-4"
                        div class "stat"
                            div class "stat-value" "8,391"
                            div class "stat-label" "lines of Go"
                        div class "stat"
                            div class "stat-value" "46"
                            div class "stat-label" "language keywords"
                        div class "stat"
                            div class "stat-value" "29"
                            div class "stat-label" "built-in functions"
                        div class "stat"
                            div class "stat-value" "5"
                            div class "stat-label" "standard modules"

                    h2 class "sec" id "intro-what" "What Say Less is"
                    p class "lede-h" "One source of truth, two execution modes. The same .sl file can be interpreted directly or compiled to a static website."
                    div class "grid grid-2"
                        a class "card" href "#lang"
                            on click
                                view = "lang"
                            span class "card-title"
                                svg class "icon" viewBox "0 0 16 16"
                                    path d "M2.5 3.5h11v9h-11z"
                                    path d "M5.5 6.5h5"
                                    path d "M5.5 9.5h3"
                            span "Language"
                            p class "card-body" "Immutable by default, three interchangeable block styles, English-like aliases, errors as values, first-class functions with real closures."
                        a class "card" href "#web"
                            on click
                                view = "web"
                            span class "card-title"
                                svg class "icon" viewBox "0 0 16 16"
                                    path d "M2 3.5h12v9H2z"
                                    path d "M2 6.5h12"
                                span "Web compiler"
                            p class "card-body" "Declare a page, drop in HTML tags, add state and events. The compiler emits a complete document with a reactive runtime attached."

                    h2 class "sec" id "intro-why" "Why it exists"
                    p "Every design decision in Say Less trades convenience for predictability. There is no type checker to fight, no package manager to configure, and nothing between your source file and the machine."
                    ul class "checks"
                        li "Zero external dependencies. The compiler is a single static Go binary."
                        li "Three block styles. Curly braces, colon plus indent, or bare indent. All three are parsed identically."
                        li "English-like aliases. when, otherwise, loop, each and give all work as first-class keywords."
                        li "Errors are values. A function returns ok(x) or err(message); nothing throws across a call boundary."
                        li "No hidden build step. sale build reads src/main.sl and writes build/web. That is the whole pipeline."

                    h2 class "sec" id "intro-next" "Where to go next"
                    div class "grid grid-3"
                        a class "card" href "#install"
                            on click
                                view = "install"
                            span class "card-title" "Install"
                            p class "card-body" "Grab a release binary or build from source in under a minute."
                        a class "card" href "#syntax"
                            on click
                                view = "syntax"
                            span class "card-title" "Learn the syntax"
                            p class "card-body" "One page that shows every construct the language accepts today."
                        a class "card" href "#status"
                            on click
                                view = "status"
                            span class "card-title" "Check the status"
                            p class "card-body" "An honest list of what works, what is partial, and what is planned."

            if view == "install"
                div class "page" id "page-install"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Getting started"
                    h1 class "page-title" "Installation"
                    p class "page-lede" "Say Less ships as a single self-contained binary. Pick a release, or compile it yourself if you would rather read the source first."

                    h2 class "sec" id "install-release" "Pre-built binaries"
                    p "The releases page publishes one archive per platform. No runtime, no toolchain, no package manager required."
                    div class "table-wrap"
                        table
                            tr
                                th "Platform"
                                th "Archive"
                            tr
                                td "Windows x64"
                                td "sale-windows-amd64.zip"
                            tr
                                td "macOS Intel"
                                td "sale-macos-amd64.tar.gz"
                            tr
                                td "macOS Apple Silicon"
                                td "sale-macos-arm64.tar.gz"
                            tr
                                td "Linux x64"
                                td "sale-linux-amd64.tar.gz"
                            tr
                                td "Linux arm64"
                                td "sale-linux-arm64.tar.gz"

                    h2 class "sec" id "install-windows" "Windows"
                    p "The Windows archive ships with an installer script that copies the binary into your user profile and registers it on your user PATH. Administrator rights are not required."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "powershell"
                            button class "code-copy" "Copy"
                        pre class "c-bash" '# Unzip, then run the bundled installer\n.\install.bat\n\n# Open a new terminal so PATH is picked up\nsale --version\nsale 0.1.0'
                    p "If your shell is still using a cached PATH, restart it. The installer only ever writes to the user environment, never the machine environment."

                    h2 class "sec" id "install-unix" "macOS and Linux"
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "bash"
                            button class "code-copy" "Copy"
                        pre class "c-bash" 'chmod +x install.sh\n./install.sh\n\n# The binary lands in ~/.sayless/bin\nsource ~/.bashrc\nsale --version'

                    h2 class "sec" id "install-source" "Build from source"
                    p "Only Go 1.21 or newer is required. The build produces a single file with no cgo and no linking against anything unusual."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "bash"
                            button class "code-copy" "Copy"
                        pre class "c-bash" 'git clone https://github.com/Itshardtofindagoodname/say_less.git\ncd say_less\ngo build -o sale ./cmd/sale/        # macOS and Linux\ngo build -o sale.exe ./cmd/sale/    # Windows\n\nsale --version'

                    h2 class "sec" id "install-project" "Create a project"
                    p "A project is a directory containing sale.toml and a src folder. sale init scaffolds one in place; sale new creates a directory first."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "bash"
                            button class "code-copy" "Copy"
                        pre class "c-bash" 'sale new hello\ncd hello\nsale run src/main.sl\n\n# or, in an existing directory\nsale init myproject'
                    p "sale create adds a starting point for a specific shape of project."
                    div class "table-wrap"
                        table
                            tr
                                th "Command"
                                th "Produces"
                            tr
                                td "sale new"
                                td "src/main.sl, sale.toml, README.md"
                            tr
                                td "sale create --web"
                                td "Web scaffold with a Dockerfile and compose.yml"
                            tr
                                td "sale create --backend"
                                td "HTTP and JSON scaffold"
                            tr
                                td "sale create --system"
                                td "Minimal scaffold, tuned for sale build --release"
                            tr
                                td "sale init"
                                td "sale.toml and src/main.sl in the current directory"

                    h2 class "sec" id "install-verify" "Verify"
                    p "sale doctor prints the version, the platform, whether a manifest was found, and the resolved install location."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "terminal"
                            button class "code-copy" "Copy"
                        pre class "c-bash" 'sale doctor\n\n# Say Less Doctor\n# ===============\n# Version: 0.1.0\n# Platform: windows/amd64\n# Project: found sale.toml\n# Installation: OK'

                    div class "callout good"
                        span class "callout-title" "Tip"
                        p "Add the directory containing the binary to your PATH once, and every command in this documentation works from any directory."

            if view == "first"
                div class "page" id "page-first"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Getting started"
                    h1 class "page-title" "Your First Program"
                    p class "page-lede" "No package to import, no entry point to declare. A .sl file is a module, and running it walks the statements in order."

                    h2 class "sec" id "first-hello" "Hello, World"
                    p "This is a complete, runnable Say Less program. Save it as hello.sl and pass the path to sale run."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'print "Hello, World!"'
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "bash"
                            button class "code-copy" "Copy"
                        pre class "c-bash" 'sale run hello.sl\nHello, World!'

                    h2 class "sec" id "first-values" "Values and variables"
                    p "Bindings are immutable by default. Reach for mut only when a value genuinely has to change, which makes the set of mutable state in a program easy to audit."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'name = "Jeet"          # immutable\nmut counter = 0      # mutable\nconst MAX_SIZE = 1024 # compile-time\n\ncounter += 1\nprint name + " has " + to_string(counter) + " point(s)"'
                    p "Types are inferred. Annotations exist but are almost never necessary."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'age = 20               # integer\nratio = 0.5            # float\nactive = true           # boolean\nitems = [1, 2, 3]       # list of integer\nperson = {"name": "Jeet", "age": 30}\n\n# explicit form, if you prefer\nport: integer = 8080'

                    h2 class "sec" id "first-control" "Control flow"
                    p "if accepts three block styles and an English alias. Pick whichever reads best at the call site; the parser treats all of them the same."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" '# curly braces\nif age >= 18 {\n    print "adult"\n} else {\n    print "child"\n}\n\n# colon and indent\nif age >= 18:\n    print "adult"\nelse:\n    print "child"\n\n# bare indent, and the English alias\nwhen age >= 18\n    print "adult"\notherwise\n    print "child"'
                    p "Loops work the same way. loop is an alias for while, each is an alias for for, and give is an alias for return."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'mut i = 0\nwhile i < 3\n    print i\n    i += 1\n\nloop i < 6\n    print i\n    i += 1\n\nfor item in ["apple", "pear"]\n    print item\n\nfor i in 1..3\n    print i'

                    h2 class "sec" id "first-functions" "Functions and errors"
                    p "Functions return ok(value) or err(message) instead of throwing. A caller inspects the result rather than wrapping the call in a try block."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'fn divide(a, b)\n    if b == 0\n        return err("division by zero")\n    return ok(a / b)\n\nresult = divide 10 2\nif result.ok\n    print result.value\n\nresult = divide 10 0\nif result.err\n    print result.error'
                    p "Closures capture their environment, so a function can hand back state it keeps to itself."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'fn counter()\n    mut count = 0\n    return fn()\n        count += 1\n        return count\n\nc = counter()\nprint c()   # 1\nprint c()   # 2'

                    h2 class "sec" id "first-tests" "Tests"
                    p "A test block lives next to the code it covers. sale test discovers them and reports the first failing assertion."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'test "addition works"\n    assert add(2, 3) == 5\n\ntest "division by zero"\n    result = divide(10, 0)\n    assert result.err\n    assert result.error == "division by zero"'
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "bash"
                            button class "code-copy" "Copy"
                        pre class "c-bash" 'sale test'

                    h2 class "sec" id "first-play" "Run it right here"
                    p "The panel below is a small Say Less interpreter written in JavaScript. It implements the same statement and expression forms documented on this page, so you can experiment without installing anything. Press Ctrl plus Enter to run."
                    div class "play"
                        div class "play-head"
                            span class "play-title" "Live interpreter"
                            button class "play-reset" "Reset"
                            button class "play-run" "Run"
                        div class "play-body"
                            textarea class "play-input" spellcheck "false" 'mut total = 0\n\nfn label(n)\n    return "item-" + to_string(n)\n\nitems = ["apple", "pear", "plum"]\n\nfor item in items\n    print label(total) + " " + item\n    total += item.length\n\nprint "total letters: " + to_string(total)'
                            pre class "play-out" ""

            if view == "syntax"
                div class "page" id "page-syntax"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Language"
                    h1 class "page-title" "Syntax"
                    p class "page-lede" "Say Less has 46 keywords, no reserved-word surprises, and no semicolons. Newlines separate statements, and a small set of trailing characters keeps a line open."

                    h2 class "sec" id "syntax-blocks" "Three block styles"
                    p "A block may be delimited by braces, by a colon followed by indentation, or by indentation alone. The colon is always optional."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'if age >= 18 {\n    print "adult"\n} else {\n    print "child"\n}\n\nif age >= 18:\n    print "adult"\nelse:\n    print "child"\n\nif age >= 18\n    print "adult"\nelse\n    print "child"\n\nwhen age >= 18 {\n    print "adult"\n} otherwise {\n    print "child"\n}'

                    h2 class "sec" id "syntax-aliases" "English aliases"
                    p "Five keywords have readable aliases. They are recognised by the lexer, not rewritten afterwards, so they behave identically everywhere."
                    div class "table-wrap"
                        table
                            tr
                                th "Keyword"
                                th "Alias"
                            tr
                                td "if"
                                td "when"
                            tr
                                td "else"
                                td "otherwise"
                            tr
                                td "while"
                                td "loop"
                            tr
                                td "for"
                                td "each"
                            tr
                                td "return"
                                td "give"

                    h2 class "sec" id "syntax-comments" "Comments"
                    p "One comment form, on one line. There is no block comment, and there is no comment character that collides with an operator."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" '# A whole-line comment\nname = "Jeet"   # a trailing comment'

                    h2 class "sec" id "syntax-newlines" "Significant newlines"
                    p "Statements end at a newline. A line stays open when it ends with an operator, an opening bracket, or a comma, which lets long expressions wrap naturally."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'total = first +\n        second +\n        third\n\nresult = compute(\n    1,\n    2\n)'

                    h2 class "sec" id "syntax-literals" "Literals"
                    div class "table-wrap"
                        table
                            tr
                                th "Kind"
                                th "Forms"
                            tr
                                td "Integer"
                                td "42, 1_000_000, 0xFF, 0b1010, 0o77"
                            tr
                                td "Float"
                                td "3.14, 0.5, 1.0e10"
                            tr
                                td "String"
                                td '"double", ''single'', \\n \\t \\" escapes'
                            tr
                                td "Boolean"
                                td "true, false"
                            tr
                                td "None"
                                td "none"
                            tr
                                td "List"
                                td "[1, 2, 3]"
                            tr
                                td "Map"
                                td '{"key": "value"}'
                            tr
                                td "Range"
                                td "1..10"

                    h2 class "sec" id "syntax-precedence" "Operator precedence"
                    p "From tightest to loosest binding."
                    div class "table-wrap"
                        table
                            tr
                                th "Level"
                                th "Operators"
                            tr
                                td "1"
                                td "member access ."
                            tr
                                td "2"
                                td "call ()"
                            tr
                                td "3"
                                td "unary -, +, not"
                            tr
                                td "4"
                                td "*, /, %"
                            tr
                                td "5"
                                td "+, -"
                            tr
                                td "6"
                                td "==, !=, <, >, <=, >="
                            tr
                                td "7"
                                td "and"
                            tr
                                td "8"
                                td "or"
                            tr
                                td "9"
                                td "= assignment"

            if view == "lang"
                div class "page" id "page-lang"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Language"
                    h1 class "page-title" "Language Guide"
                    p class "page-lede" "Everything the interpreter accepts today, grouped by the kind of value it deals with. Nothing on this page is aspirational."

                    h2 class "sec" id "lang-variables" "Variables"
                    p "Bindings are immutable unless declared with mut. const is reserved for compile-time values."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'name = "Jeet"\nmut counter = 0\nconst MAX_SIZE = 1024\n\ncounter += 1\ncounter -= 1\ncounter *= 2\ncounter /= 3\ncounter %= 5'

                    h2 class "sec" id "lang-functions" "Functions"
                    p "Parentheses are optional at the call site. Default arguments are named, so a call reads the same as a declaration."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'fn add(a, b)\n    return a + b\n\nfn greet(name, greeting = "Hello")\n    print greeting + ", " + name\n\nadd 2 3\nadd(2, 3)\ngreet "Jeet"\ngreet "Jeet", greeting = "Hi"'
                    p "Functions are values, which makes higher-order patterns straightforward."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'fn apply(f, value)\n    return f(value)\n\ndouble = fn(x) x * 2\nprint apply double 5   # 10'

                    h2 class "sec" id "lang-collections" "Lists and maps"
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'items = [1, 2, 3]\nitems.push(4)\nprint items.length      # 4\nprint items.pop()       # 4\nprint items.join(", ")   # 1, 2, 3\nprint items.map(fn(x) x * 2)    # [2, 4, 6]\nprint items.filter(fn(x) x > 1) # [2, 3]\n\nperson = {"name": "Jeet", "age": 30}\nprint person.name\nprint keys(person)     # ["name", "age"]\nprint values(person)   # ["Jeet", 30]\nprint has(person, "name")'

                    h2 class "sec" id "lang-strings" "Strings"
                    p "Strings are immutable, so every method returns a new value."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'name = "hello world"\nprint name.upper()\nprint name.lower()\nprint name.length\nprint name.trim()\nprint name.contains("world")\nprint name.split(" ")\nprint name.replace("hello", "hey")\nprint name.starts_with("hello")\nprint name.ends_with("world")\nprint name.index_of("world")\nprint name.substring(0, 5)\nprint name.chars()\nprint name.to_int()'

                    h2 class "sec" id "lang-modules" "Modules"
                    p "Every .sl file is a module. use brings one into scope, and dot-qualified names reach into it."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" '# utils.sl\nfn helper()\n    return 42\n\n# main.sl\nuse utils\nprint utils.helper()\n\nuse fs\nuse http\nuse json\nuse ./models/user'
                    p "A relative use searches the project directory. A bare use resolves a built-in module."

                    h2 class "sec" id "lang-structs" "Structs"
                    p "Structs are named records. Field access is dot notation on an instance."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'struct Point\n    x integer\n    y integer\n\np = Point(x: 10, y: 20)\nprint p.x   # 10\nprint p.y   # 20'
                    div class "callout warn"
                        span class "callout-title" "Not implemented yet"
                        p "Methods on structs are parsed but not evaluated. A struct holds data only."

                    h2 class "sec" id "lang-errors" "Error handling"
                    p "Every fallible function returns a result value. There is no exception to catch and no stack to unwind."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'fn parse_port(text)\n    value = text.to_int()\n    if value < 1 or value > 65535\n        return err("port out of range")\n    return ok(value)\n\nresult = parse_port("8080")\nif result.ok\n    print "listening on " + to_string(result.value)\nif result.err\n    print "bad input: " + result.error'

            if view == "web"
                div class "page" id "page-web"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Framework"
                    h1 class "page-title" "Say Less Web"
                    p class "page-lede" "This page is the example. Everything below the sidebar was declared in src/main.sl, compiled by sale build, and shipped as static HTML with a small reactive runtime."

                    h2 class "sec" id "web-page" "Pages and routes"
                    p "A page block declares a route and the tree of elements beneath it. The first page in a file is the one that gets written out."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'page "/"\n    main\n        h1 "My Website"\n        p "Welcome to Say Less Web."'

                    h2 class "sec" id "web-elements" "Elements and attributes"
                    p "HTML tags are written directly. An attribute is a name followed by a value, and a trailing string becomes the element text."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'h1 class "title" "Hello"\np "This is a paragraph."\na href "/about" "Go to About"\nimg src "/logo.png" alt "Logo"\ninput type "text" placeholder "Enter name"'
                    div class "callout warn"
                        span class "callout-title" "Attribute names are identifiers"
                        p "Attributes are lexed as identifiers, so a name cannot contain a hyphen. data- and aria- attributes are not expressible in .sl today; set them from app.js instead."

                    h2 class "sec" id "web-state" "State"
                    p "A state declaration becomes a reactive cell. Assign to it in an event handler and every expression that reads it is re-evaluated."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'page "/"\n    state count = 0\n\n    main\n        h1 "Counter: " + count\n\n        button "Increment"\n            on click\n                count += 1\n\n        button "Reset"\n            on click\n                count = 0'
                    p "The click above is real. The sidebar on this page is wired the same way, and the counter is the hits value on this page's state block."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'button class "btn" "Clicked " + hits + " times"\n    on click\n        hits += 1'

                    h2 class "sec" id "web-events" "Events"
                    p "on names a DOM event and the indented block beneath it is the body. Any standard event name works."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'button "Save"\n    on click\n        print "saved"\n\ninput type "text"\n    on input\n        value = input.value\n\nform\n    on submit\n        print "submitted"'

                    h2 class "sec" id "web-conditionals" "Conditionals"
                    p "A top-level if becomes a pair of HTML comments at compile time and a display toggle at runtime. Keep the branches at the same nesting depth as the if, not nested inside each other."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'state view = "home"\n\nif view == "home"\n    div class "page"\n        h1 "Home"\nif view == "about"\n    div class "page"\n        h1 "About"'

                    h2 class "sec" id "web-layout" "Project layout"
                    p "Styles in src/styles are copied verbatim to build/web/styles. Everything in public is copied to build/web/public. The result is a static bundle with no server required."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "text"
                            button class "code-copy" "Copy"
                        pre class "c-text" 'mywebsite/\n    sale.toml\n    src/\n        main.sl          # the only source file\n        styles/\n            main.css     # copied to build/web/styles\n    public/\n        app.js           # copied to build/web/public\n        img/              # graphs and images\n        vendor/           # local copies of npm packages\n    build/\n        web/\n            index.html     # generated\n            runtime.js     # generated'

                    h2 class "sec" id "web-assets" "Loading local assets"
                    p "link and script are ordinary elements, so pointing them at a local path costs nothing and avoids a CDN entirely."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'page "/"\n    link rel "stylesheet" href "/styles/main.css"\n    script src "/public/vendor/gsap.min.js"\n    script src "/public/app.js"'
                    p "To get a package onto the page, run sale install and then copy the file you need out of node_modules into public/vendor. The Standard Library page shows the manifest this site uses."

                    h2 class "sec" id "web-runtime" "The generated runtime"
                    p "sale build appends a single inline script exposing window.SL. It is small enough to read in one sitting."
                    div class "table-wrap"
                        table
                            tr
                                th "Member"
                                th "Behaviour"
                            tr
                                td "SL.state"
                                td "Plain object holding every state variable"
                            tr
                                td "SL.setState(k, v)"
                                td "Assigns a key and re-renders"
                            tr
                                td "SL.getState(k)"
                                td "Reads a key"
                            tr
                                td "SL.evalExpr(e)"
                                td "Evaluates an expression against current state"
                            tr
                                td "SL.runHandler(c)"
                                td "Runs a handler body and diffs the result"
                            tr
                                td "SL.render()"
                                td "Re-evaluates expressions and conditionals"
                            tr
                                td "SL.renderConditionals()"
                                td "Toggles display on each if range"

                    h2 class "sec" id "web-server" "HTTP server"
                    p "A separate mode. Routes return values, and json encodes them."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'use http\nuse json\n\nserver on 8080\n\nget "/"\n    return "API is running"\n\nget "/api/users"\n    return json [{"id": 1, "name": "Alice"}]\n\npost "/api/users"\n    return json {"status": "created", "user": request.body}'

            if view == "compare"
                div class "page" id "page-compare"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Compare"
                    h1 class "page-title" "Similarities"
                    p class "page-lede" "Say Less is not an exotic language. It reads like Python, allocates like a functional language, and ships errors back as values. Here is the honest comparison."

                    h2 class "sec" id "compare-table" "Side by side"
                    div class "table-wrap"
                        table
                            tr
                                th "Feature"
                                th "Say Less"
                                th "Elsewhere"
                            tr
                                td "Block style"
                                td "braces, colon, or indent"
                                td "Python and Go differ; most pick one"
                            tr
                                td "Semicolons"
                                td "never required"
                                td "required in Go, Java, JavaScript"
                            tr
                                td "Default mutability"
                                td "immutable, opt in with mut"
                                td "mutable in Python, Go, JavaScript"
                            tr
                                td "Error model"
                                td "ok(x) and err(msg) values"
                                td "exceptions, or multiple"
                            tr
                                td "Functions"
                                td "first-class, with closures"
                                td "common, but not universal"
                            tr
                                td "Comments"
                                td "a single hash form"
                                td "two or more forms"
                            tr
                                td "Type system"
                                td "inferred, no annotations needed"
                                td "static, dynamic, or gradual"
                            tr
                                td "Runtime dependencies"
                                td "none"
                                td "interpreter plus toolchain"

                    h2 class "sec" id "compare-python" "Against Python"
                    p "The block grammar is deliberately Python-shaped. The differences are the ones that make sense for a systems language: immutability by default, and errors as return values rather than exceptions."
                    div class "table-wrap"
                        table
                            tr
                                th "Concept"
                                th "Python"
                                th "Say Less"
                            tr
                                td "Indentation"
                                td "required"
                                td "one of three options"
                            tr
                                td "Assignment"
                                td "x = 1"
                                td "mut x = 1 to reassign"
                            tr
                                td "None"
                                td "None"
                                td "none"
                            tr
                                td "Boolean"
                                td "True, False"
                                td "true, false"
                            tr
                                td "Loop"
                                td "for x in xs"
                                td "for, or each"
                            tr
                                td "Return early"
                                td "return"
                                td "return, or give"

                    h2 class "sec" id "compare-go" "Against Go"
                    p "Same operator set, same significant newlines, no semicolons. Say Less drops static typing and gains value-level error handling."
                    div class "table-wrap"
                        table
                            tr
                                th "Concept"
                                th "Go"
                                th "Say Less"
                            tr
                                td "Statement end"
                                td "newline or semicolon"
                                td "newline"
                            tr
                                td "Blocks"
                                td "braces only"
                                td "braces, colon, or indent"
                            tr
                                td "Declarations"
                                td "var, :=, short form"
                                td "name, mut name, const name"
                            tr
                                td "Errors"
                                td "second return value"
                                td "ok and err values"
                            tr
                                td "Build"
                                td "go build"
                                td "sale build"

                    h2 class "sec" id "compare-closer" "Where it is genuinely different"
                    ul class "checks"
                        li "The block delimiter is a choice, not a consequence. A file may mix all three styles."
                        li "English aliases are lexer-level keywords, so each works identically in every position."
                        li "Errors travel as ordinary values, which means a fallible call composes with and, or, and if without a special form."
                        li "The web compiler is part of the language, not a separate framework. A .sl file is either a program or a page, and the same grammar covers both."

            if view == "status"
                div class "page" id "page-status"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Honest status"
                    h1 class "page-title" "Status and Roadmap"
                    p class "page-lede" "A short list of what works today, what is half-built, and what has not been started. Everything here was checked against the compiler in this repository, not against a design document."

                    h2 class "sec" id "status-works" "Working today"
                    div class "table-wrap"
                        table
                            tr
                                th "Area"
                                th "State"
                                th "Notes"
                            tr
                                td "Lexer and parser"
                                td
                                    span class "badge on" "full"
                                td "46 keywords, four numeric bases, escapes in strings"
                            tr
                                td "Tree-walking interpreter"
                                td
                                    span class "badge on" "full"
                                td "All control flow, closures, methods on built-in types"
                            tr
                                td "Error values"
                                td
                                    span class "badge on" "full"
                                td "ok and err, inspectable with .ok, .value, .err, .error"
                            tr
                                td "Test blocks"
                                td
                                    span class "badge on" "full"
                                td "sale test discovers and runs them"
                            tr
                                td "Web compiler"
                                td
                                    span class "badge on" "full"
                                td "Elements, attributes, state, events, one page per file"
                            tr
                                td "Built-in modules"
                                td
                                    span class "badge on" "full"
                                td "math, json, strings, io, os"
                            tr
                                td "CLI"
                                td
                                    span class "badge on" "full"
                                td "run, build, dev, test, fmt, check, repl, clean, doctor"
                            tr
                                td "npm and pip integration"
                                td
                                    span class "badge on" "full"
                                td "Declared in sale.toml, installed by sale install"

                    h2 class "sec" id "status-partial" "Partial or surprising"
                    div class "table-wrap"
                        table
                            tr
                                th "Area"
                                th "State"
                                th "What actually happens"
                            tr
                                td "Multiple pages"
                                td
                                    span class "badge warn" "partial"
                                td "Only the first page block is written to index.html"
                            tr
                                td "for in a page"
                                td
                                    span class "badge warn" "partial"
                                td "The loop body is emitted once, not repeated per item"
                            tr
                                td "Components"
                                td
                                    span class "badge warn" "partial"
                                td "An instance renders as an empty container with data attributes"
                            tr
                                td "Page title"
                                td
                                    span class "badge warn" "partial"
                                td "Hardcoded to Say Less Web App; app.js overwrites it"
                            tr
                                td "Inline style blocks"
                                td
                                    span class "badge off" "no"
                                td "Parsed, then emitted as an HTML comment"
                            tr
                                td "Hyphenated attributes"
                                td
                                    span class "badge off" "no"
                                td "The lexer cannot produce a name containing a hyphen"
                            tr
                                td "Struct methods"
                                td
                                    span class "badge off" "no"
                                td "Parsed, not evaluated"
                            tr
                                td "Self-hosting"
                                td
                                    span class "badge off" "no"
                                td "The compiler is written in Go"

                    h2 class "sec" id "status-notes" "Notes for contributors"
                    p "Two constraints explain most of the partial rows above, and both come from the lexer rather than from the web compiler."
                    ol class "steps"
                        li "A .sl file must be ASCII. Multi-byte characters are not preserved through the text pipeline, so accented prose has to live in a CSS or JavaScript file."
                        li "The lexer does not emit ampersand, question mark, semicolon or exclamation as standalone tokens. Inside a string literal every one of them is fine, so prose and code samples are unaffected."

                    h2 class "sec" id "status-roadmap" "Roadmap"
                    div class "table-wrap"
                        table
                            tr
                                th "Phase"
                                th "Description"
                                th "State"
                            tr
                                td "Phase 0"
                                td "Tree-walking interpreter"
                                td
                                    span class "badge on" "current"
                            tr
                                td "Phase 1"
                                td "Bytecode compiler and virtual machine"
                                td
                                    span class "badge warn" "planned"
                            tr
                                td "Phase 2"
                                td "Compiler core in Say Less"
                                td
                                    span class "badge off" "planned"
                            tr
                                td "Phase 3"
                                td "Full self-hosting"
                                td
                                    span class "badge off" "planned"

                    h2 class "sec" id "status-features" "On the list"
                    ul class "checks"
                        li "match expressions for pattern matching"
                        li "task and await for green-thread concurrency"
                        li "The question-mark operator for error propagation"
                        li "Methods on structs"
                        li "A package registry and a publishing flow"
                        li "WebSocket support in the HTTP server"
                        li "A more capable linter and formatter"
                        li "Several pages per file in web mode"

            if view == "arch"
                div class "page" id "page-arch"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Reference"
                    h1 class "page-title" "Architecture"
                    p class "page-lede" "Five packages, one direction of dependency, and two pipelines that share the front half."

                    h2 class "sec" id "arch-flow" "The two pipelines"
                    p "Both start with the lexer and the parser. They diverge after that, which is why a file can be either a program or a page without the toolchain caring."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "text"
                            button class "code-copy" "Copy"
                        pre class "c-text" 'Interpreter mode\n\n    .sl -> Lexer -> Tokens -> Parser -> AST -> Evaluator -> Result\n\n\nWeb compiler mode\n\n    .sl -> Lexer -> Tokens -> Parser -> AST -> Web Compiler -> Web IR -> Generator\n                                                                                    ->\n                                                                                       HTML + CSS + JS'

                    h2 class "sec" id "arch-pipeline" "Web IR node types"
                    p "The compiler lowers the AST into a small intermediate representation, and the generator walks that. The set is deliberately tiny."
                    div class "table-wrap"
                        table
                            tr
                                th "IR node"
                                th "Emits"
                            tr
                                td "IRText"
                                td "escaped static text"
                            tr
                                td "IRInterp"
                                td "a concatenation of text and bindings"
                            tr
                                td "IRBinding"
                                td "a span carrying data-sl-expr"
                            tr
                                td "IRElement"
                                td "an HTML element with attributes and children"
                            tr
                                td "IRConditional"
                                td "an if, else, /if comment range"
                            tr
                                td "IRLoop"
                                td "a for comment range around the body"
                            tr
                                td "IRState"
                                td "a state comment read by the generator"
                            tr
                                td "IRComponent"
                                td "a container carrying data-component"
                            tr
                                td "StyleBlock"
                                td "an HTML comment, currently inert"
                            tr
                                td "IRAwait"
                                td "a loading, error, success comment range"

                    h2 class "sec" id "arch-chart" "Compilation pipeline, measured"
                    p "Generated by reading the source tree rather than by hand. The script that produces every figure on this page lives in tools/gen_graphs.py."
                    div class "fig"
                        div class "fig-head"
                            span class "fig-title" "Pipeline shape"
                            span class "badge" "auto-generated"
                        div class "fig-frame"
                            img class "fig-light" src "/public/img/pipeline-light.png" alt "Diagram of the Say Less compilation pipeline from source to output"
                            img class "fig-dark" src "/public/img/pipeline-dark.png" alt "Diagram of the Say Less compilation pipeline from source to output"
                        p class "fig-cap" "Two pipelines share the lexer and the parser, then split into an evaluator and a web IR generator."

                    h2 class "sec" id "arch-packages" "Packages"
                    div class "table-wrap"
                        table
                            tr
                                th "Package"
                                th "Responsibility"
                            tr
                                td "internal/lexer"
                                td "Source text to tokens, including indentation"
                            tr
                                td "internal/parser"
                                td "Tokens to AST, including pages and components"
                            tr
                                td "internal/eval"
                                td "Tree-walking evaluator, environment, built-ins"
                            tr
                                td "internal/web"
                                td "AST to Web IR to HTML, CSS and JavaScript"
                            tr
                                td "cmd/sale"
                                td "CLI subcommands, project scaffolding, dev server"

                    h2 class "sec" id "arch-runtime" "Reactive runtime"
                    p "render walks every element carrying data-sl-expr and rewrites its text, then walks the comment tree and toggles display on each conditional range. There is no diffing and no virtual DOM; the document is small enough that a full pass is cheaper than tracking it."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "javascript"
                            button class "code-copy" "Copy"
                        pre class "c-js" 'render() {\n  document.querySelectorAll("[data-sl-expr]").forEach(el => {\n    el.textContent = this.evalExpr(el.getAttribute("data-sl-expr"));\n  });\n  this.renderConditionals();\n}'

            if view == "cli"
                div class "page" id "page-cli"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Reference"
                    h1 class "page-title" "CLI Reference"
                    p class "page-lede" "Every subcommand the binary exposes, with the flag or argument it expects. All of them run from a project directory containing sale.toml."

                    h2 class "sec" id "cli-core" "Core commands"
                    div class "table-wrap"
                        table
                            tr
                                th "Command"
                                th "Description"
                            tr
                                td "sale run FILE"
                                td "Lex, parse and evaluate a single .sl file"
                            tr
                                td "sale build"
                                td "Build the project into build/web"
                            tr
                                td "sale build --release"
                                td "Same, with optimisation enabled"
                            tr
                                td "sale dev"
                                td "Development server with file watching"
                            tr
                                td "sale test"
                                td "Discover and run every test block"

                    h2 class "sec" id "cli-project" "Project commands"
                    div class "table-wrap"
                        table
                            tr
                                th "Command"
                                th "Description"
                            tr
                                td "sale new NAME"
                                td "Create a project directory with a scaffold"
                            tr
                                td "sale init [NAME]"
                                td "Write sale.toml and src/main.sl in place"
                            tr
                                td "sale create --web NAME"
                                td "Web scaffold, Dockerfile and compose.yml"
                            tr
                                td "sale create --backend NAME"
                                td "HTTP and JSON scaffold"
                            tr
                                td "sale create --system NAME"
                                td "Minimal scaffold for a release build"

                    h2 class "sec" id "cli-packages" "Package commands"
                    div class "table-wrap"
                        table
                            tr
                                th "Command"
                                th "Description"
                            tr
                                td "sale install"
                                td "Install everything declared in sale.toml"
                            tr
                                td "sale add PACKAGE"
                                td "Add a dependency and rewrite sale.toml"
                            tr
                                td "sale remove PACKAGE"
                                td "Drop a dependency from sale.toml"

                    h2 class "sec" id "cli-tooling" "Tooling commands"
                    div class "table-wrap"
                        table
                            tr
                                th "Command"
                                th "Description"
                            tr
                                td "sale fmt [FILE]"
                                td "Format one file, or every .sl file"
                            tr
                                td "sale check [FILE]"
                                td "Parse without evaluating, to surface errors early"
                            tr
                                td "sale repl"
                                td "Interactive prompt with a persistent environment"
                            tr
                                td "sale clean"
                                td "Remove build and .sale directories"
                            tr
                                td "sale doctor"
                                td "Version, platform, manifest and install location"

                    h2 class "sec" id "cli-manifest" "sale.toml"
                    p "The manifest is TOML, but the parser that reads it is intentionally small. Dependency keys are unquoted, and the ecosystem is prefixed."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "toml"
                            button class "code-copy" "Copy"
                        pre class "c-toml" 'name = "docs"\nversion = "0.1.0"\n\n[dependencies]\nhttp = "0.1"\njson = "0.1"\nnpm:gsap = "3.12.5"\npip:matplotlib = "3.9.0"'
                    div class "callout warn"
                        span class "callout-title" "Edit the file by hand"
                        p "sale add rewrites the whole manifest and reorders the dependency map. If you care about the order or a comment in the file, edit it directly and then run sale install."
                    p "sale install resolves built-in modules without touching the network. For an npm entry it shells out to npm, and for a pip entry it shells out to pip, using the package name rather than the declared version."

                    h2 class "sec" id "cli-repl" "The REPL"
                    p "Variables and functions defined on one line stay available on the next, which makes it a reasonable place to poke at the standard library."
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "terminal"
                            button class "code-copy" "Copy"
                        pre class "c-bash" 'sale repl\n> 1 + 1\n2\n> name = "Jeet"\n> print "Hello, " + name\nHello, Jeet\n> exit'

            if view == "stdlib"
                div class "page" id "page-stdlib"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Reference"
                    h1 class "page-title" "Standard Library"
                    p class "page-lede" "Five modules and a set of free functions, all available without a use statement in most cases and fully implemented today."

                    h2 class "sec" id "stdlib-math" "math"
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'use math\n\nprint math.sqrt(144)   # 12\nprint math.floor(3.7)   # 3\nprint math.ceil(3.2)    # 4\nprint math.pow(2, 10)   # 1024\nprint math.pi'
                    div class "table-wrap"
                        table
                            tr
                                th "Function"
                                th "Result"
                            tr
                                td "math.sqrt(x)"
                                td "square root"
                            tr
                                td "math.pow(base, exp)"
                                td "base raised to exp"
                            tr
                                td "math.floor(x)"
                                td "largest integer at or below x"
                            tr
                                td "math.ceil(x)"
                                td "smallest integer at or above x"
                            tr
                                td "math.log(x)"
                                td "natural logarithm"
                            tr
                                td "math.pi, math.e"
                                td "constants"

                    h2 class "sec" id "stdlib-json" "json"
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'use json\n\ndata = json.decode("{\\"x\\": 42}")\nprint data.x\n\nencoded = json.encode({"a": 1, "b": 2})\nprint encoded'
                    div class "callout"
                        span class "callout-title" "Escaping"
                        p "A backslash inside a Say Less string is written twice. The decode call above uses four characters to produce the two that JSON expects."

                    h2 class "sec" id "stdlib-strings" "strings"
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'use strings\n\nprint strings.contains("hello world", "world")  # true\nparts = strings.split("a,b,c", ",")             # ["a", "b", "c"]\njoined = strings.join(["x", "y"], "-")          # "x-y"\nprint strings.replace("a-b", "-", "_")\nprint strings.has_prefix("sale", "sa")\nprint strings.has_suffix("sale", "le")'

                    h2 class "sec" id "stdlib-io" "io and os"
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "say_less"
                            button class "code-copy" "Copy"
                        pre class "c-sl" 'use io\nuse os\n\ncontent = io.read("notes.txt")\nio.write("out.txt", "hello")\nprint io.exists("notes.txt")\n\nargs = os.args\nhome = os.env("HOME")\nstart = os.clock()'

                    h2 class "sec" id "stdlib-builtins" "Free functions"
                    div class "table-wrap"
                        table
                            tr
                                th "Function"
                                th "Description"
                            tr
                                td "print(x)"
                                td "Write a value to stdout with a newline"
                            tr
                                td "len(x)"
                                td "Length of a string, list or map"
                            tr
                                td "to_string(x)"
                                td "Render any value as text"
                            tr
                                td "to_int(x), to_float(x)"
                                td "Numeric conversion"
                            tr
                                td "type_of(x)"
                                td "Name of the runtime type"
                            tr
                                td "abs(x), min(a, b), max(a, b)"
                                td "Arithmetic helpers"
                            tr
                                td "range(n) or a..b"
                                td "Build an iterable range"
                            tr
                                td "push(l, x), pop(l)"
                                td "List mutation, returning the removed value"
                            tr
                                td "keys(m), values(m), has(m, k)"
                                td "Map inspection"
                            tr
                                td "slice(x, start, end)"
                                td "Substring or sublist"
                            tr
                                td "char(n), ord(s)"
                                td "Character conversion"
                            tr
                                td "ok(x), err(msg)"
                                td "Result values"
                            tr
                                td "assert(cond)"
                                td "Fail the current test when false"
                            tr
                                td "exit(code)"
                                td "Stop with a status code"

                    h2 class "sec" id "stdlib-chart" "What ships in the box"
                    p "Every free function and module, counted from the source."
                    div class "fig"
                        div class "fig-head"
                            span class "fig-title" "Standard library surface"
                            span class "badge" "auto-generated"
                        div class "fig-frame"
                            img class "fig-light" src "/public/img/stdlib-light.png" alt "Bar chart of the standard library surface by module"
                            img class "fig-dark" src "/public/img/stdlib-dark.png" alt "Bar chart of the standard library surface by module"
                        p class "fig-cap" "Function counts per built-in module, plus the free-function total."

            if view == "data"
                div class "page" id "page-data"

                    span class "eyebrow"
                        span class "eyebrow-dot"
                        span "Measured"
                    h1 class "page-title" "Metrics"
                    p class "page-lede" "Every number on this page was read out of the repository while building the site. Regenerate the figures with one command and they update."

                    h2 class "sec" id "data-command" "Regenerating"
                    div class "code"
                        div class "code-head"
                            span class "code-lang" "bash"
                            button class "code-copy" "Copy"
                        pre class "c-bash" 'pip install matplotlib\npython tools/gen_graphs.py --repo ..\say_less'
                    p "The script counts Go lines by package, parses the built-in module registries, scans the test suite for test blocks and assertions, and counts keywords, HTML tags and IR node types straight from the source. Each figure is written twice, once per theme, so the page never has to recolour an image at runtime."

                    h2 class "sec" id "data-surface" "Lines of code"
                    p "Production and test lines, split by package."
                    div class "fig"
                        div class "fig-head"
                            span class "fig-title" "Go lines by package"
                            span class "badge" "auto-generated"
                        div class "fig-frame"
                            img class "fig-light" src "/public/img/surface-light.png" alt "Horizontal bar chart of Go lines of code by package, split into production and test"
                            img class "fig-dark" src "/public/img/surface-dark.png" alt "Horizontal bar chart of Go lines of code by package, split into production and test"
                        p class "fig-cap" "7,650 production lines and 741 test lines across 12 packages. The interpreter, not the web compiler, is the bulk of it."

                    h2 class "sec" id "data-tests" "Test coverage"
                    p "Test blocks and assertions, counted from every file in the tests directory."
                    div class "fig"
                        div class "fig-head"
                            span class "fig-title" "Test blocks and assertions"
                            span class "badge" "auto-generated"
                        div class "fig-frame"
                            img class "fig-light" src "/public/img/corpus-light.png" alt "Bar chart comparing test blocks with assertions"
                            img class "fig-dark" src "/public/img/corpus-dark.png" alt "Bar chart comparing test blocks with assertions"
                        p class "fig-cap" "30 test blocks carrying 68 assertions, an average of a little over two assertions per block."

                    h2 class "sec" id "data-vocab" "Language surface"
                    p "The size of the language, measured three ways."
                    div class "fig"
                        div class "fig-head"
                            span class "fig-title" "Language vocabulary"
                            span class "badge" "auto-generated"
                        div class "fig-frame"
                            img class "fig-light" src "/public/img/vocabulary-light.png" alt "Bar chart of language keywords, HTML tags and IR node types"
                            img class "fig-dark" src "/public/img/vocabulary-dark.png" alt "Bar chart of language keywords, HTML tags and IR node types"
                        p class "fig-cap" "46 keywords, 55 recognised HTML tags and 12 web IR node types. The tag list is why the web surface feels familiar."

                    h2 class "sec" id "data-numbers" "The short version"
                    div class "grid grid-4"
                        div class "stat"
                            div class "stat-value" "8,391"
                            div class "stat-label" "Go lines"
                        div class "stat"
                            div class "stat-value" "12"
                            div class "stat-label" "packages"
                        div class "stat"
                            div class "stat-value" "68"
                            div class "stat-label" "assertions"
                        div class "stat"
                            div class "stat-value" "0"
                            div class "stat-label" "runtime dependencies"

        aside class "toc" id "toc"
            p class "toc-label" "On this page"
            div id "toc-list"
            div class "toc-foot"
                div
                    span "Version"
                    span "0.1.0"
                div
                    span "Runtime"
                    span "Go, no cgo"
                div
                    span "Assets"
                    span "local only"

        footer class "foot"
            span "Say Less 0.1.0 - documentation"
            span class "foot-spacer"
            a class "link" href "#intro" "Top"
                on click
                    view = "intro"
            a class "link" href "https://github.com/Itshardtofindagoodname/say_less" "Source"
            span "Built with sale build, GSAP and matplotlib."
