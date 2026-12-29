# VerifyScript study of Day.js

This branch adds contracts for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion). Run the following commands from the project root with the VerifyScript CLI on your path.

```sh
vsc check --isolated src/locale/am.js src/locale/ar-dz.js src/locale/ar-iq.js \
  src/locale/ar-kw.js src/locale/ar-ly.js src/locale/ar-ma.js src/locale/ar-sa.js \
  src/locale/ar-tn.js src/locale/ar.js src/locale/be.js src/locale/bg.js src/locale/bn-bd.js \
  src/locale/br.js src/locale/ca.js src/locale/cs.js src/locale/de.js src/locale/es.js \
  src/locale/fr.js src/locale/ja.js src/locale/km.js src/locale/ko.js src/locale/ku.js \
  src/locale/nl.js src/locale/pl.js src/locale/ru.js src/locale/sk.js src/locale/sl.js \
  src/locale/sv-fi.js src/locale/sv.js src/locale/uk.js src/locale/zh-cn.js src/locale/zh-hk.js \
  src/locale/zh-tw.js src/locale/zh.js src/plugin/bigIntSupport/index.js \
  src/plugin/duration/index.js src/utils.js
```

Expect 51 verified functions and zero diagnostics. The checks cover duration arithmetic, shared utilities, plural rules, ordinals and time-of-day labels. The locale arrows have moved to named module constants so the checker can read their contracts. Their bodies are unchanged. Some contracts capture current behavior even when the result is unexpected, including the noon flag for Arabic locales.
