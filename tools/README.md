# Tools

Repository-maintenance scripts. They are read-only unless explicitly stated.

## Layout check

```powershell
python -B tools/check_layout.py
python -B tools/check_layout.py --hash
python -B tools/check_layout.py --artifacts --hash
```

The check verifies:

- the expected source, data and model roots exist;
- every tracked path pinned by `benchmark/definition/runtime.json` resolves (and with `--artifacts`, optional untracked experiment binaries under `artifacts/` too);
- with `--hash`, every pinned SHA-256 present on disk still matches;
- no `.pyc`, virtual environment or `node_modules` files are tracked;
- the `training_data_generation` compatibility shim resolves to
  `training_runs/training_data_generation`.

It never imports MuJoCo, loads a model or starts a flight.
