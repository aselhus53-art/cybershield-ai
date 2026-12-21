# Safe example inputs

All values here are fake (documentation IP ranges, `example` domains).
Try them offline — nothing is fetched:

```bash
npx cybershield-check headers --file examples/headers-weak.txt
npx cybershield-check headers --file examples/headers-strong.txt
npx cybershield-check phishing --file examples/phishing-message.txt
npx cybershield-check email --file examples/email-headers.txt
npx cybershield-check logs --file examples/auth.log
npx cybershield-check securitytxt --file examples/security.txt
```

The same inputs power the test suite in `../test/fixtures/`.
