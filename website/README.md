# docs

## Development

    sale dev

## Build

    sale build --release

## Docker

    docker compose up --build

## What is Say Less Web?

Say Less Web lets you build interactive websites without writing HTML, CSS, or JavaScript.
Just write Say Less and the compiler handles everything else.

### Example

```
page "/"

    state count = 0

    main
        h1 "Counter"
        button "Click: " + count
            on click
                count += 1
```
