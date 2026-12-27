"""Shared helpers for the hap.com.eg scripts: fetch a page and decode its
Nuxt payload (devalue format)."""
import json, os, re, sys, urllib.request

BASE = "https://www.hap.com.eg"


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read().decode("utf-8")


def decode(raw):
    """Nuxt payload (devalue): a flat array; objects/arrays hold indices."""
    arr = json.loads(raw)
    memo = {}

    def res(i):
        if i in memo:
            return memo[i]
        v = arr[i]
        if isinstance(v, list):
            if v and isinstance(v[0], str) and v[0] in ("ShallowReactive", "Reactive", "Ref", "ShallowRef", "EmptyRef", "EmptyShallowRef"):
                out = res(v[1]) if len(v) > 1 else None
            elif v and isinstance(v[0], str) and v[0] in ("Set",):
                out = [res(x) for x in v[1:]]
            elif v and isinstance(v[0], str) and v[0] == "Date":
                out = v[1]
            else:
                out = []
                memo[i] = out
                out.extend(res(x) if isinstance(x, int) else x for x in v)
                return out
        elif isinstance(v, dict):
            out = {}
            memo[i] = out
            for k, x in v.items():
                out[k] = res(x) if isinstance(x, int) else x
            return out
        else:
            out = v
        memo[i] = out
        return out

    return res(0)


