# /// script
# requires-python = ">=3.8"
# ///
# A real terminal for record.mjs: runs a program in a pseudo-terminal of the given size and passes bytes both ways.
# usage: terminal.py COLS ROWS FOLDER program args...
import fcntl, os, pty, select, signal, struct, sys, termios, time

cols, rows, folder, cmd = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3], sys.argv[4:]
size = struct.pack('HHHH', rows, cols, 0, 0)
pid, fd = pty.fork()
if pid == 0:
    fcntl.ioctl(0, termios.TIOCSWINSZ, size); os.chdir(folder); os.execvp(cmd[0], cmd)
fcntl.ioctl(fd, termios.TIOCSWINSZ, size)
try:
    while True:
        ready = select.select([fd, 0], [], [])[0]
        if fd in ready:
            data = os.read(fd, 65536)
            if not data: break
            os.write(1, data)
        if 0 in ready:
            data = os.read(0, 65536)
            if not data: break
            os.write(fd, data)
except OSError: pass
for sig in (signal.SIGHUP, signal.SIGTERM, signal.SIGKILL):
    try: os.killpg(pid, sig); time.sleep(0.2); os.waitpid(pid, os.WNOHANG)
    except (ProcessLookupError, PermissionError, ChildProcessError): break
