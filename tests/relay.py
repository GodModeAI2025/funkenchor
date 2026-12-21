"""Isolierter coturn-Test. Alle TURN-Anmeldedaten bleiben im Speicher."""
import json
import os
from pathlib import Path
import secrets
import socket
import subprocess
import sys
import tempfile
import threading
import time

work = Path('.work').resolve()
work.mkdir(exist_ok=True)
binary = Path(os.environ.get('TURNSERVER', work / 'relay' / 'turnserver')).resolve()
host = '127.0.0.1'


def ports():
    for _ in range(100):
        start = 23000 + secrets.randbelow(19000)
        held = []
        try:
            for port in range(start, start + 35):
                for kind in (socket.SOCK_DGRAM, socket.SOCK_STREAM):
                    s = socket.socket(socket.AF_INET, kind)
                    held.append(s)
                    s.bind((host, port))
            return start
        except OSError:
            pass
        finally:
            for s in held:
                s.close()
    raise RuntimeError('Kein freier Portbereich')


def feed(path, stop, data):
    # coturn liest seine Konfiguration beim Start in mehreren Durchgängen.
    while not stop.wait(.06):
        try:
            fd = os.open(path, os.O_WRONLY | os.O_NONBLOCK)
        except OSError:
            continue
        try:
            os.write(fd, data)
        except BrokenPipeError:
            pass
        finally:
            os.close(fd)


def run():
    assert binary.is_file(), 'TURNSERVER muss auf das lokale coturn-Programm zeigen.'
    port = ports()
    accounts = [[secrets.token_hex(10), secrets.token_hex(20)] for _ in range(2)]
    data = ''.join(f'user={user}:{pw}\n' for user, pw in accounts).encode()
    with tempfile.TemporaryDirectory(dir=work) as tmp:
        path = Path(tmp) / 'auth.conf'
        os.mkfifo(path, 0o600)
        stop = threading.Event()
        feeder = threading.Thread(target=feed, args=(path, stop, data), daemon=True)
        feeder.start()
        cmd = [binary, '-c', path, '--log-file=stdout', '-a', '--realm=funkenchor.invalid',
               '--no-tls', '--no-tcp-relay', '--no-dynamic-realms', '--no-multicast-peers',
               '--allow-loopback-peers', '--denied-peer-ip=0.0.0.0-255.255.255.255',
               '--allowed-peer-ip=127.0.0.1', f'--listening-ip={host}', f'--relay-ip={host}',
               f'--listening-port={port}', f'--min-port={port+2}', f'--max-port={port+34}',
               '--relay-threads=1', f'--pidfile={tmp}/test.pid']
        srv = subprocess.Popen(cmd, cwd=tmp, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            for _ in range(70):
                if srv.poll() is not None:
                    raise RuntimeError('coturn ist vorzeitig beendet worden')
                with socket.socket() as test:
                    test.settimeout(.2)
                    if test.connect_ex((host, port)) == 0:
                        break
                time.sleep(.1)
            else:
                raise RuntimeError('Kein lokaler Listener')
            sockets = subprocess.check_output(['lsof', '-nP', '-a', '-p', str(srv.pid), '-i'], text=True)
            assert all(host in row for row in sockets.splitlines()[1:])
            assert 'UDP' in sockets and '(LISTEN)' in sockets
            print(f'coturn PID {srv.pid} nur auf Loopback, Port {port}, Relay {port+2}–{port+34}', flush=True)
            config = json.dumps(dict(accounts=accounts, url=f'turn:{host}:{port}?transport=udp'))
            env = dict(os.environ, TMPDIR=str(work))
            for key in ('ICE_DIRECT', 'DEBUG', 'PWDEBUG', 'TEST_URL'):
                env.pop(key, None)
            return subprocess.run(['node', 'tests/relay.cjs', *sys.argv[1:]], env=env,
                                  input=config, text=True, timeout=160).returncode
        finally:
            stop.set()
            feeder.join()
            if srv.poll() is None:
                srv.terminate()
                try:
                    srv.wait(timeout=3)
                except subprocess.TimeoutExpired:
                    srv.kill()
                    srv.wait()
            assert srv.poll() is not None
            with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as probe:
                probe.bind((host, port))
            print('coturn beendet, UDP-Port frei.')


if __name__ == '__main__':
    sys.exit(run())
