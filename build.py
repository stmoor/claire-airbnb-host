#!/usr/bin/env python3
"""Build the app into one HTML file for publishing.

Usage: python3 build.py OUT.html [--app DIR]
DIR defaults to this script's folder. Copy the folder first and fill the config/ files
for the host; build from the copy. The files listed in manifest.txt are joined in order:
styles into <!-- build:styles -->, scripts into <!-- build:scripts --> (one block scope).
"""
import os, sys

def build(app, out):
    names = [l.strip() for l in open(os.path.join(app, 'manifest.txt'), encoding='utf-8')
             if l.strip() and not l.startswith('#')]
    read = lambda n: open(os.path.join(app, n), encoding='utf-8').read().rstrip('\n')
    css = '\n'.join(read(n) for n in names if n.endswith('.css'))
    js = '\n\n'.join('/* --- %s --- */\n%s' % (n, read(n)) for n in names if n.endswith('.js'))
    html = read('index.html') + '\n'
    for mark in ('<!-- build:styles -->', '<!-- build:scripts -->'):
        if html.count(mark) != 1:
            sys.exit('index.html must contain %s exactly once' % mark)
    html = html.replace('<!-- build:styles -->', '<style>\n' + css + '\n</style>')
    html = html.replace('<!-- build:scripts -->', '<script>\n{\n' + js + '\n}\n</script>')
    left = [l.strip() for l in html.split('\n')
            if 'FILL' in l and not l.strip().startswith(('//', '/*', '*'))]
    open(out, 'w', encoding='utf-8').write(html)
    print('built', out, len(html), 'bytes')
    if left:
        print('warning: %d line(s) still say FILL:' % len(left))
        for l in left[:10]: print('  ', l[:100])

if __name__ == '__main__':
    args = sys.argv[1:]
    if not args: sys.exit(__doc__)
    app = os.path.dirname(os.path.abspath(__file__))
    if '--app' in args:
        i = args.index('--app'); app = args[i + 1]; del args[i:i + 2]
    build(app, args[0])
