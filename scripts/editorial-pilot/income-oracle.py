"""Independent Decimal oracle: closed-form receipts plus daily candidate cash balances.
No imports of the JS implementation. Decimal half-up prorating, explicit payment dates.
"""
from decimal import Decimal, ROUND_HALF_UP
import json, random
r=random.Random(20261214)
def scaled(m,d): return int((Decimal(m)*Decimal(max(0,d))/30).quantize(Decimal(1),rounding=ROUND_HALF_UP))
def compute(v):
 d=v['days']
 def accrued(k,day):return scaled(v[k],day-v[k+'Start']+1)
 def paid(k,day):
  first=v[k+'Pay'];cycle=v[k+'Cycle']
  if day<first:return 0
  last=first+(day-first)//cycle*cycle
  return accrued(k,last)
 def expenses(day):return scaled(v['personal'],day)+scaled(v['business'],day)
 def receipts(day):return scaled(v['other'],day)+sum(paid(k,day)for k in ['public','private'])
 balances=[(max(0,expenses(day)-receipts(day)),day)for day in range(1,d+1)]
 peak=max([n for n,day in balances],default=0)
 before=max(0,expenses(d)-receipts(d))
 return dict(expenses=expenses(d),resources=receipts(d),unpaid=sum(accrued(k,d)-paid(k,d)for k in ['public','private']),beforeReserve=before,afterReserve=max(0,before-v['reserve']),peak=peak,peakDay=next((day for n,day in balances if n==peak),0)if peak else 0,peakAfterReserve=max(0,peak-v['reserve']))
base=dict(net=200000,personal=150000,business=50000,other=20000,public=90000,private=0,reserve=100000,days=60,publicStart=4,publicPay=30,publicCycle=30,privateStart=1,privatePay=1,privateCycle=30)
cases=[base,{**base,'days':0},{**base,'publicPay':100},{**base,'publicCycle':1},{**base,'personal':1,'business':1,'other':0,'public':0,'days':1},{**base,'personal':100000000000,'business':100000000000,'days':3660}]
for _ in range(140):
 v={k:r.randrange(0,25000001)for k in ['net','personal','business','other','public','private','reserve']};v['days']=r.randrange(0,731)
 for k in ['public','private']:
  v[k+'Start']=r.randrange(1,121);v[k+'Pay']=v[k+'Start']+r.randrange(0,91);v[k+'Cycle']=r.choice([1,30])
 cases.append(v)
print(json.dumps([dict(input=v,expected=compute(v))for v in cases],indent=2))
