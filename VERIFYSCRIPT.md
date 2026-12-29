# VerifyScript study of Day.js

This branch adds contracts to the source for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion). Run the following commands from the project root with the VerifyScript CLI on your path.

```sh
vsc check --isolated src/plugin/duration/index.js src/utils.js
```

Expect 5 verified functions and zero diagnostics. The checks cover duration arithmetic and two shared utilities. The rounding and absolute value guarantees assume finite inputs. Parsing, serialization and calendar operations remain outside the proofs.
