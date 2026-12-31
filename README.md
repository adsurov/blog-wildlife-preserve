# Wildlife preserve

An example for an article on [surov.me](https://surov.me) about where to start when you are asked to raise test coverage.

It is a page for a made-up wildlife preserve. Visitors can see which trails are open and report an injured animal.

At the start, only the animal of the day has tests. The report form has none. Your task is to choose what to test first.

The idea came from [Sharpen](https://sharpen.design/), a design challenge generator: "Design a small product for a wildlife preserve".

## Run it

You need Node 26 and pnpm.

```sh
pnpm install
pnpm dev        # open http://localhost:3000
pnpm test       # run the tests
pnpm coverage   # run the tests and show the coverage report
```

## Branches

| Branch | What is inside |
|---|---|
| `before` | Only the animal of the day is tested |
| `after` | Tests for the ranger card, the report form and the trail status are added |

You start on `before`. To see the finished tests, run `git switch after`.

## Try it yourself

1. Stay on `before` and run `pnpm coverage`.
2. Pick a file and find out what it does on the page.
3. Write one test for one situation.
4. Break that behaviour in the code. The test should fail.

## Credits

Lynx photo: [Steve Slater](https://commons.wikimedia.org/wiki/File:Eurasian_lynx_(13869641574).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), background removed.

Ranger photo: [Anthony Tran](https://stocksnap.io/photo/people-girl-HQR8BJFZID), [CC0](https://creativecommons.org/publicdomain/zero/1.0/), cropped. Ada Moss is made up.

## License

The code is under the [MIT license](LICENSE). The photos keep their own licenses, listed above.
