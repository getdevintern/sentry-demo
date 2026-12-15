# sentry-demo

A tiny checkout script with one deliberate bug, used to demo the
[DevIntern Sentry integration](https://devintern.com/docs/code/sentry-integration):
an error reported to Sentry becomes a pull request with the fix.

```bash
bun install
echo "SENTRY_DSN=<your project DSN>" > .env
bun run checkout          # reports the crash to Sentry
bun test
```
