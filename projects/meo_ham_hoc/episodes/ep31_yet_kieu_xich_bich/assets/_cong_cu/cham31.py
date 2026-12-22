# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "faster-whisper"]
# ///
# Chấm xác suất máy nghe ra cách viết đúng so với cách viết sai cho từng bản đọc (0 = cao nhất) — ep27
import sys, subprocess, math
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.tokenizer import Tokenizer
from faster_whisper.audio import pad_or_trim
sys.stdout.reconfigure(encoding="utf-8")
V = Path(sys.argv[1]); ONLY = set(sys.argv[2:])
import json
C = json.loads(r"""{"B03":[["đúng","Giờ, tua lại. Giả sử Tào Tháo có Yết Kiêu."],["Kiêu","Giờ, tua lại. Giả sử Tào Tháo có Ít Kiêu."],["Kêu","Giờ, tua lại. Giả sử Tào Tháo có Yết Kêu."]],"B04":[["đúng","Tương truyền, ông đi dưới nước như trên đất bằng. Vua cho chọn vũ khí, ông chỉ xin một chiếc dùi sắt."],["sin","Tương truyền, ông đi dưới nước như trên đất bằng. Vua cho chọn vũ khí, ông chỉ sin một chiếc dùi sắt."],["bằn","Tương truyền, ông đi dưới nước như trên đất bằn. Vua cho chọn vũ khí, ông chỉ xin một chiếc dùi sắt."],["rùi","Tương truyền, ông đi dưới nước như trên đất bằng. Vua cho chọn vũ khí, ông chỉ xin một chiếc rùi sắt."]],"B05":[["đúng","Nửa đêm, ông lặn qua sông, ngoi lên cạnh thuyền Hoàng Cái. Nồng mùi dầu. Thuyền lửa!"],["ngói","Nửa đêm, ông lặn qua sông, ngói lên cạnh thuyền Hoàng Cái. Nồng mùi dầu. Thuyền lửa!"],["lừa","Nửa đêm, ông lặn qua sông, ngoi lên cạnh thuyền Hoàng Cái. Nồng mùi dầu. Thuyền lừa!"],["lặng","Nửa đêm, ông lặng qua sông, ngoi lên cạnh thuyền Hoàng Cái. Nồng mùi dầu. Thuyền lửa!"]],"B06":[["đúng","Ông lặn xuống, đục đáy cả hai mươi chiếc. Đục lỗ nào, nhét giẻ lỗ nấy, cho khỏi chìm ngay. Rồi buộc mọi nút giẻ vào một sợi dây."],["lặng","Ông lặng xuống, đục đáy cả hai mươi chiếc. Đục lỗ nào, nhét giẻ lỗ nấy, cho khỏi chìm ngay. Rồi buộc mọi nút giẻ vào một sợi dây."],["rẻ","Ông lặn xuống, đục đáy cả hai mươi chiếc. Đục lỗ nào, nhét rẻ lỗ nấy, cho khỏi chìm ngay. Rồi buộc mọi nút rẻ vào một sợi dây."],["đấy","Ông lặn xuống, đục đấy cả hai mươi chiếc. Đục lỗ nào, nhét giẻ lỗ nấy, cho khỏi chìm ngay. Rồi buộc mọi nút giẻ vào một sợi dây."]],"B07":[["đúng","Khổng Minh cầu được gió đông. Hoàng Cái vung đao. Hai mươi thuyền bùng cháy, lao thẳng tới."],["đào","Khổng Minh cầu được gió đông. Hoàng Cái vung đào. Hai mươi thuyền bùng cháy, lao thẳng tới."],["Khỏng","Khỏng Minh cầu được gió đông. Hoàng Cái vung đao. Hai mươi thuyền bùng cháy, lao thẳng tới."],["Khẩu","Khẩu Minh cầu được gió đông. Hoàng Cái vung đao. Hai mươi thuyền bùng cháy, lao thẳng tới."],["lau","Khổng Minh cầu được gió đông. Hoàng Cái vung đao. Hai mươi thuyền bùng cháy, lau thẳng tới."]],"B08":[["đúng","Dưới nước, Yết Kiêu giật dây."],["Ít","Dưới nước, Ít Kiêu giật dây."],["dậy","Dưới nước, Yết Kiêu giật dậy."],["dấy","Dưới nước, Yết Kiêu giật dấy."]],"B09":[["đúng","Giẻ bật ra, nước ùa vào. Chìm sạch."],["Chim","Giẻ bật ra, nước ùa vào. Chim sạch."],["ua","Giẻ bật ra, nước ua vào. Chìm sạch."],["mật","Giẻ mật ra, nước ùa vào. Chìm sạch."]],"B10":[["đúng","Thế còn ít. Đánh giặc Nguyên, người ta kể, có đêm ông đục ba mươi thuyền."],["Thê","Thê còn ít. Đánh giặc Nguyên, người ta kể, có đêm ông đục ba mươi thuyền."],["dặc","Thế còn ít. Đánh dặc Nguyên, người ta kể, có đêm ông đục ba mươi thuyền."],["kề","Thế còn ít. Đánh giặc Nguyên, người ta kề, có đêm ông đục ba mươi thuyền."]],"B12":[["đúng","Sử chép, có trận ta thua, thủy quân tản hết. Bến chỉ còn một con thuyền: Yết Kiêu vẫn chờ Trần Hưng Đạo."],["Sự","Sự chép, có trận ta thua, thủy quân tản hết. Bến chỉ còn một con thuyền: Yết Kiêu vẫn chờ Trần Hưng Đạo."],["tàn","Sử chép, có trận ta thua, thủy quân tàn hết. Bến chỉ còn một con thuyền: Yết Kiêu vẫn chờ Trần Hưng Đạo."],["chặn","Sử chép, có chặn ta thua, thủy quân tản hết. Bến chỉ còn một con thuyền: Yết Kiêu vẫn chờ Trần Hưng Đạo."],["chận","Sử chép, có chận ta thua, thủy quân tản hết. Bến chỉ còn một con thuyền: Yết Kiêu vẫn chờ Trần Hưng Đạo."]],"B13":[["đúng","Chủ tướng vừa lên, thuyền rời bến. Kỵ binh giặc ập tới thì đã muộn."],["Chú","Chú tướng vừa lên, thuyền rời bến. Kỵ binh giặc ập tới thì đã muộn."],["ấp","Chủ tướng vừa lên, thuyền rời bến. Kỵ binh giặc ấp tới thì đã muộn."],["muốn","Chủ tướng vừa lên, thuyền rời bến. Kỵ binh giặc ập tới thì đã muốn."]],"B14":[["đúng","Tào Tháo có tám mươi ba vạn quân, mà không có Yết Kiêu. Đại Việt thì có."],["Kiều","Tào Tháo có tám mươi ba vạn quân, mà không có Yết Kiều. Đại Việt thì có."],["khống","Tào Tháo có tám mươi ba vạn quân, mà khống có Yết Kiêu. Đại Việt thì có."],["Việt","Tào Tháo có tám mươi ba vạn quân, mà không có Yết Kiêu. Đài Việt thì có."],["vàng","Tào Tháo có tám mươi ba vàng quân, mà không có Yết Kiêu. Đại Việt thì có."],["cò","Tào Tháo có tám mươi ba vạn quân, mà không có Yết Kiêu. Đại Việt thì cò."]]}""")
m = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=8)
tk = Tokenizer(m.hf_tokenizer, True, task="transcribe", language="vi")
for b, cs in C.items():
    if ONLY and b not in ONLY: continue
    for f in sorted(V.glob(f"*/{b}.mp3")):
        raw = subprocess.run(["ffmpeg","-v","error","-i",str(f),"-af","loudnorm=I=-18","-ac","1","-ar","16000","-f","f32le","-"], capture_output=True).stdout
        x = np.concatenate([np.zeros(4800, np.float32), np.frombuffer(raw, np.float32)])
        feat = m.feature_extractor(x); n = feat.shape[-1]
        enc = m.encode(pad_or_trim(feat)); res = []
        for _, c in cs:
            t = tk.encode(" " + c); r = m.model.align(enc, tk.sot_sequence, [t], min(n, 3000))[0]
            res.append(sum(math.log(max(p, 1e-9)) for p in r.text_token_probs))
        top = max(res)
        print(b, f.parent.name.ljust(6), " ".join(f"{l}:{s-top:6.1f}" for s, (l, _) in zip(res, cs)), flush=True)
