# -*- coding: utf-8 -*-
"""通用今译注入器：python inject_jinyi.py <数据模块名>
   数据模块需提供 TEXT(n->str) 与 YAO(n->list[str])。
   幂等：字段存在则替换，不存在则插入。首次运行自动备份。"""
import json, re, shutil, os, sys, importlib

mod_name = sys.argv[1]
m = importlib.import_module(mod_name)
TEXT, YAO = m.TEXT, m.YAO
nums = sorted(TEXT)

DATA = "../data-yijing.js"
BAK = "data-yijing.before_jinyi_%d_%d.js" % (nums[0], nums[-1])
if not os.path.exists(BAK):
    shutil.copy(DATA, BAK)
js = open(DATA, encoding="utf-8").read()

for n in nums:
    start = js.find("{ n:%d," % n)
    end = js.find("{ n:%d," % (n + 1)) if n < 64 else len(js)
    assert start > 0 and end > start, "定位失败 n=%d" % n
    block = js[start:end]

    new_yao = "yaoRead:" + json.dumps(YAO[n], ensure_ascii=False)
    mm = re.search(r"yaoRead:\[[^\]]*\]", block)
    if mm:
        block = block[:mm.start()] + new_yao + block[mm.end():]
    else:
        i = block.find("\n  read:")
        assert i > 0, "read 定位失败 n=%d" % n
        block = block[:i] + "\n  " + new_yao + "," + block[i:]

    new_text = "textRead:" + json.dumps(TEXT[n], ensure_ascii=False)
    m2 = re.search(r'textRead:"[^"]*"', block)
    if m2:
        block = block[:m2.start()] + new_text + block[m2.end():]
    else:
        i = block.find("\n  yao:[")
        assert i > 0, "yao 定位失败 n=%d" % n
        block = block[:i] + "\n  " + new_text + "," + block[i:]

    js = js[:start] + block + js[end:]

open(DATA, "w", encoding="utf-8").write(js)
print("已注入 %d-%d 卦；textRead %d，yaoRead %d"
      % (nums[0], nums[-1],
         len(re.findall(r"textRead:", js)), len(re.findall(r"yaoRead:", js))))
