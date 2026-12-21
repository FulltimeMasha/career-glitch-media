import json,sys
EP=json.load(open(f'work/{sys.argv[1]}/ep.json'));ts=[1.5]
for s in EP['segs']:
  if s['k'] in ('word','count') : ts.append(round((s['ev'][-1] if s['ev'] else s['t0'])+0.6,2))
  if s['k'] in ('game','yourturn') and len(ts)<40: ts.append(round(s['p0']+0.8,2))
  if s['k'] in ('chant','answer','checklist','story'): ts.append(round(s['t1']-0.6,2))
seen=[];[seen.append(t) for t in ts if t not in seen]
n=int(sys.argv[2]) if len(sys.argv)>2 else 18
step=max(1,len(seen)//n);print(','.join(str(t) for t in seen[::step][:n]))
