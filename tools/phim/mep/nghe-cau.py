# nghe-cau.py <canh.json> <ra.json> <danh sách.txt> <phần>/<tổng>: nghe riêng từng câu trong danh sách
import sys,os,json,time,numpy as np,soundfile as sf,sherpa_onnx as so
A=os.environ['MO_HINH']+'/'
R=so.OfflineRecognizer.from_transducer(encoder=A+'encoder.int8.onnx',decoder=A+'decoder.int8.onnx',joiner=A+'joiner.int8.onnx',tokens=A+'tokens.txt',num_threads=1,model_type='nemo_transducer')
C=json.load(open(sys.argv[1])); p,q=map(int,sys.argv[4].split('/')); X=[x.split('|') for x in open(sys.argv[3]).read().split(',') if x]; X=X[p::q]; t=time.time(); O={}; kho={}
for k,i in X:
    if k not in kho: kho.clear(); kho[k]=sf.read(f'wav/{k}.wav',dtype='float32')[0]
    l=C[k]['l'][int(i)]; x=kho[k]; y=x[int(l[3]*16000):int(l[4]*16000)].copy(); m=min(80,len(y)); y[-m:]*=np.linspace(1,0,m)
    s=R.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(3200,'float32'),y,np.zeros(4800,'float32')])); R.decode_stream(s); O[f'{k}|{i}']=s.result.text.strip()
    if len(O)%60==0: json.dump(O,open(f'{sys.argv[2]}.{p}','w'),ensure_ascii=False)
json.dump(O,open(f'{sys.argv[2]}.{p}','w'),ensure_ascii=False); print('XONG',len(O),round(time.time()-t),'giây',flush=True)
