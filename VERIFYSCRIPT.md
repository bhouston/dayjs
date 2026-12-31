# VerifyScript study of Day.js

This branch adds contracts for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion).

```sh
npm run verify
```

Expect 97 verified functions and zero diagnostics. The checks cover duration arithmetic, shared utilities, plural rules, relative times, ordinals and time-of-day labels. Some locale arrows have moved to named module constants. The others have their contracts in the locale object. Their bodies are unchanged. Some contracts capture current behavior even when the result is unexpected, including the noon flag for Arabic locales.
