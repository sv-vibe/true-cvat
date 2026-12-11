#!/usr/bin/env bash
# Exercise both build entry points in a disposable checkout, with stubbed image operations.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/bin" "$work/tree/verify"
cp "$root"/{build-ui.sh,build-server.sh,Dockerfile,Dockerfile.server} "$work/tree/"
cd "$work/tree"
printf '#!/bin/sh\ncat >/dev/null\n' > verify/policy_bundle.sh
chmod +x verify/policy_bundle.sh
git init -q
git add .
cat >"$work/bin/docker" <<'STUB'
#!/usr/bin/env bash
case "$1" in
    save) printf image-bytes; [ "${FAIL:-}" != docker ] || exit 42 ;;
    image) [ "$2" != inspect ] || echo image-id ;;
esac
STUB
cat >"$work/bin/gzip" <<'STUB'
#!/usr/bin/env bash
if [ "${FAIL:-}" = gzip ]; then cat >/dev/null; echo partial; exit 43; fi
exec "$SYSTEM_GZIP" "$@"
STUB
chmod +x "$work/bin/"*
SYSTEM_GZIP="$(command -v gzip)"
export SYSTEM_GZIP PATH="$work/bin:$PATH" IMAGE=test/image:archive SAVE=1
for wrapper in build-ui.sh build-server.sh; do
    archive=test-image-archive.tar.gz
    printf previous > "$archive"
    chmod 640 "$archive"
    for failure in docker gzip; do
        if FAIL="$failure" "./$wrapper" </dev/null >"$work/run.log" 2>&1; then
            echo "$wrapper succeeded despite a failed $failure" >&2; exit 1
        else
            code=$?
            case "$failure/$code" in docker/42|gzip/43) ;; *) cat "$work/run.log" >&2; exit 1 ;; esac
        fi
        printf previous | cmp - "$archive"
        if compgen -G "$archive.tmp.*" >/dev/null; then echo "temporary archive remains" >&2; exit 1; fi
    done
    "./$wrapper" </dev/null >"$work/run.log" 2>&1 || { cat "$work/run.log" >&2; exit 1; }
    printf image-bytes | cmp - <("$SYSTEM_GZIP" -dc "$archive")
    test "$(stat -c %a "$archive")" = 640
    echo "$wrapper preserved its archive on both failures and replaced it on success"
done
