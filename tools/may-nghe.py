# Làm lại các file trong may/: tai nghe trong máy, dùng để chấm từng chữ ở mục Shadowing (maynghe.js).
#   python3 tools/may-nghe.py <thư mục tạm>
# Cần: pip install onnx onnxruntime numpy. Tải về từ GitHub của k2-fsa/sherpa-onnx và từ registry.npmjs.org.
#
# Mô hình: NVIDIA NeMo stt_en_conformer_ctc_small (CC BY 4.0), bản ONNX int8 của sherpa-onnx. Bản gốc có hai bảng cho tiếng dài vài phút;
# câu ở đây dài nhất 20 giây, tức 500 khung sau khi rút bốn, nên cắt hai bảng đó đi: 44 MB còn 16 MB, kết quả không đổi (đoạn cuối file này đo lại).
# onnxruntime-web phải là 1.18: từ 1.19 chỉ còn bản nhiều luồng, mà GitHub Pages không cho trang dùng nhiều luồng.
#
# Đã đo trong Chromium: mở mất 1,3 giây, nghe 46 phần nghìn giây cho mỗi giây tiếng. Hai mốc -1,5 và -4 trong maynghe.js cân bằng 246 câu của diễn viên thật:
# đúng câu thì 97% số chữ qua, đọc câu khác thì 5%. Giọng máy đọc kiểu nuốt âm cuối, giọng Trung, Nhật, Ấn vẫn được trung bình 80 đến 97%.
import gzip, io, os, shutil, sys, tarfile, urllib.request
import numpy as np, onnx, onnxruntime as ort
from onnx import numpy_helper as nh

GOC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'may')
TAM = sys.argv[1] if len(sys.argv) > 1 else sys.exit('cần một thư mục tạm: python3 tools/may-nghe.py <thư mục>')
TEN, KHUNG = 'sherpa-onnx-nemo-ctc-en-conformer-small', 500


def tai(url, ten):
    p = os.path.join(TAM, ten)
    if not os.path.exists(p):
        with urllib.request.urlopen(url) as r, open(p, 'wb') as f:
            shutil.copyfileobj(r, f)
    return p


def mot(goi, duoi):
    with tarfile.open(goi) as t:
        m = next(x for x in t.getmembers() if x.name.endswith(duoi) and x.isfile())
        return t.extractfile(m).read()


def cat(b):
    m = onnx.load_model_from_string(b); g = m.graph; I = {t.name: t for t in g.initializer}
    vi = nh.to_array(I['onnx::Slice_714']); assert vi.shape == (1, 9999, 176), vi.shape
    mat = nh.to_array(I['onnx::Slice_772'])
    I['onnx::Slice_714'].CopyFrom(nh.from_array(vi[:, 5000 - KHUNG:5000 + KHUNG - 1].copy(), 'onnx::Slice_714'))
    I['onnx::Slice_772'].CopyFrom(nh.from_array(mat[:, :KHUNG, :KHUNG].copy(), 'onnx::Slice_772'))
    g.initializer.append(nh.from_array(np.array(KHUNG, dtype=np.int64), 'giua_moi')); k = 0  # chỗ nào lấy 5000 làm giữa bảng thì đổi sang giữa mới
    for n in g.node:
        if n.op_type in ('Sub', 'Add'):
            for i, x in enumerate(n.input):
                if x == 'ortshared_17_7_0':
                    n.input[i] = 'giua_moi'; k += 1
    assert k == 2, k
    onnx.checker.check_model(m)
    return m.SerializeToString()


def main():
    os.makedirs(TAM, exist_ok=True)
    a = tai(f'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{TEN}.tar.bz2', TEN + '.tar.bz2')
    o = tai('https://registry.npmjs.org/onnxruntime-web/-/onnxruntime-web-1.18.0.tgz', 'ort.tgz')
    goc = mot(a, 'model.int8.onnx'); nho = cat(goc)
    A, B = (ort.InferenceSession(x, providers=['CPUExecutionProvider']) for x in (goc, nho)); r = np.random.default_rng(1)
    for T in (60, 333, 800, 1990):
        f = {'audio_signal': r.standard_normal((1, 80, T)).astype(np.float32), 'length': np.array([T], dtype=np.int64)}
        lech = float(np.abs(A.run(None, f)[0] - B.run(None, f)[0]).max()); print(T, 'khung, lệch', lech); assert lech < 1e-3
    for ten, b in (('nghe.bin', nho), ('chay.bin', mot(o, 'package/dist/ort-wasm-simd.wasm'))):
        z = io.BytesIO()
        with gzip.GzipFile(fileobj=z, mode='wb', compresslevel=9, mtime=0) as f:
            f.write(b)
        open(os.path.join(GOC, ten), 'wb').write(z.getvalue()); print(ten, len(b), '->', len(z.getvalue()), 'byte: sửa NANG trong maynghe.js nếu khác')
    js = mot(o, 'package/dist/ort.wasm.min.js').split(b'//# sourceMappingURL')[0].rstrip() + b'\n'  # bỏ dòng trỏ tới file .map không có ở đây
    open(os.path.join(GOC, 'ort.js'), 'wb').write(js); open(os.path.join(GOC, 'chu.txt'), 'wb').write(mot(a, 'tokens.txt'))


main()
