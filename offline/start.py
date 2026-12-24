"""Serve only the exported site on this computer."""
import http.server, pathlib, urllib.parse, webbrowser, shutil, re, threading
ROOT = pathlib.Path(__file__).resolve().parent / "site"
HOST = "127.0.0.1:18741"
URL = "http://" + HOST + "/IELTS_web/"

class Site(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, url):
        path = urllib.parse.unquote(urllib.parse.urlsplit(url).path)
        missing = ROOT / ".missing"
        if not path.startswith("/IELTS_web/"):
            return str(missing)
        file = (ROOT / path[len("/IELTS_web/"):]).resolve()
        if ROOT not in file.parents and ROOT != file:
            return str(missing)
        if file == ROOT:
            file = ROOT / "index.html"
        elif not file.is_file():
            file = pathlib.Path(str(file).rstrip("/") + ".html")
        return str(file if file.is_file() else missing)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Content-Security-Policy", "default-src 'self' data: blob:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'self'; form-action 'self'; base-uri 'self'")
        super().end_headers()

    def send_head(self):
        self.remaining = None
        if self.headers.get("Host") != HOST:
            self.send_error(403)
            return
        path = self.translate_path(self.path)
        match = re.fullmatch(r"bytes=(\d+)-(\d*)", self.headers.get("Range", ""))
        if not match or not pathlib.Path(path).is_file():
            return super().send_head()
        size = pathlib.Path(path).stat().st_size
        start = int(match[1])
        end = min(int(match[2] or size - 1), size - 1)
        if start > end:
            self.send_error(416)
            return
        self.remaining = end - start + 1
        stream = open(path, "rb")
        stream.seek(start)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(self.remaining))
        self.end_headers()
        return stream

    def copyfile(self, source, output):
        try:
            self.transfer(source, output)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def transfer(self, source, output):
        if self.remaining is None:
            return shutil.copyfileobj(source, output)
        while self.remaining:
            chunk = source.read(min(65536, self.remaining))
            if not chunk:
                break
            output.write(chunk)
            self.remaining -= len(chunk)

    def log_message(self, *args):
        pass

if __name__ == "__main__":
    with http.server.ThreadingHTTPServer(("127.0.0.1", 18741), Site) as server:
        print(URL, "  Ctrl+C 退出")
        threading.Timer(.5, webbrowser.open, [URL]).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
