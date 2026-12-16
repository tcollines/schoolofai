#!/bin/bash
# Voice and render one course end to end.  usage: engine/run.sh <courseDir> [lesson ids...]
set -e
cd "$(dirname "$0")/.."
C=$1; shift
PY=${PY:-python3}
FF=${FF:-ffmpeg}
export CHROME=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
node engine/dump.mjs "$C"
"$PY" engine/tts.py "$C" "$FF" "$@"
node engine/build.mjs "$C" "$FF" ../../frontend/public "$@"
node engine/gen.mjs "$C"
