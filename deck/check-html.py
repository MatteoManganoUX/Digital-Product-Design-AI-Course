#!/usr/bin/env python3
"""One-off: validate HTML tag balance of a deck file."""
import sys
from html.parser import HTMLParser

VOID = {'link', 'br', 'img', 'meta', 'input', 'hr'}

class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.errs = []
    def handle_starttag(self, tag, attrs):
        if tag not in VOID:
            self.stack.append((tag, self.getpos()))
    def handle_endtag(self, tag):
        if not self.stack:
            self.errs.append(f'stray </{tag}> at {self.getpos()}')
            return
        top, pos = self.stack.pop()
        if top != tag:
            self.errs.append(f'mismatch: <{top}> opened {pos}, closed </{tag}> at {self.getpos()}')

p = P()
with open(sys.argv[1], encoding='utf-8') as f:
    p.feed(f.read())
for t, pos in p.stack:
    p.errs.append(f'unclosed <{t}> opened at {pos}')
print('ERRORS:' if p.errs else f'{sys.argv[1]}: OK — all tags balanced')
for e in p.errs:
    print(' ', e)
