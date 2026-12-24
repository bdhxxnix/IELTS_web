import pathlib, zipfile
root = pathlib.Path(__file__).resolve().parent
site = root.parent / "out"
assert (site / "index.html").exists()
with zipfile.ZipFile(root.parent / "IELTS-offline.zip", "w", zipfile.ZIP_STORED) as archive:
    for name in ["start.py", "Start.cmd", "Start.command", "README.md"]:
        archive.write(root / name, name)
    for f in site.rglob("*"):
        if f.is_file():
            assert not f.is_symlink() and not f.name.startswith(".env")
            archive.write(f, "site/" + f.relative_to(site).as_posix())
