/* LMS LKT – gen-tpl-data.js: KHO MẪU BÀI TOÁN THỰC TIỄN – TƯ DUY (v3.3)
 * Bối cảnh Việt Nam và quốc tế; số liệu thực tế được làm tròn hoặc ghi rõ “giả định”.
 * Cú pháp: xem đầu tệp gen-tpl.js. Mỗi mẫu sinh nhiều câu khác nhau (đổi số, đổi bối cảnh, đổi phương án). */
'use strict';
const GEN_TPL_DATA = {
toan: String.raw`
# 10|0|Bài 2.|TH|Tập hợp – khảo sát sở thích
V: n=35..48; a=15..30; b=12..28; c=3..10
?: a+b-c<=n && c<min(a,b)
Q: Một lớp có {=n} học sinh, trong đó {=a} bạn thích bóng đá, {=b} bạn thích cầu lông và {=c} bạn thích cả hai môn. Số học sinh không thích môn nào trong hai môn trên là bao nhiêu?
A: =n-(a+b-c)
W: n-a-b+2*c; a+b-c; n-a
E: Số bạn thích ít nhất một môn: $|A\cup B|={=a}+{=b}-{=c}={=a+b-c}$. Số bạn không thích môn nào: $ {=n}-{=a+b-c}={=n-a-b+c}$.
I: Một lớp có {=n} học sinh, {=a} bạn thích bóng đá, {=b} bạn thích cầu lông, {=c} bạn thích cả hai môn.
S: Số bạn chỉ thích bóng đá là {#a-c}.
S: Số bạn chỉ thích cầu lông là {#b-c}.
S: Số bạn thích ít nhất một trong hai môn là {#a+b-c}.
S: Số bạn không thích môn nào là {#n-a-b+c}.

# 10|0|Bài 1.|VD|Tư duy – góc giữa hai kim đồng hồ
V: h=1..11; m=[0,10,15,20,30,40,45,50]
Q: Lúc {=h} giờ {=m} phút, góc nhỏ nhất tạo bởi kim giờ và kim phút của đồng hồ là bao nhiêu độ?
A: =min(abs(30*h+0.5*m-6*m),360-abs(30*h+0.5*m-6*m))||độ
W: abs(30*h-6*m); abs(30*h-5.5*m)+30; 30*h
E: Kim giờ ở vị trí $30\cdot{=h}+0{,}5\cdot{=m}={=30*h+0.5*m}^\circ$, kim phút ở $6\cdot{=m}={=6*m}^\circ$; góc nhỏ nhất bằng {=min(abs(30*h+0.5*m-6*m),360-abs(30*h+0.5*m-6*m))}°.

# 10|1|Bài 4.|VD|Bài toán tối ưu – tiệm bánh
V: p=[bánh croissant/bánh baguette/Pháp||bánh mochi/bánh dorayaki/Nhật Bản||bánh pía/bánh in/Sóc Trăng||bánh bao/bánh giò/Hà Nội]; N=50..100; X=20..45; Y=20..45; a=20..40; b=10..19
?: X<N && Y<N && X+Y>N
Q: Một tiệm bánh mỗi ngày làm tối đa {=N} chiếc gồm {=p0} và {=p1} (công thức từ {=p2}). Do nguyên liệu, mỗi ngày làm không quá {=X} chiếc {=p0} và không quá {=Y} chiếc {=p1}. Lãi mỗi chiếc {=p0} là {=a} nghìn đồng, mỗi chiếc {=p1} là {=b} nghìn đồng. Lãi lớn nhất mỗi ngày là bao nhiêu nghìn đồng?
A: =a*X+b*(N-X)||nghìn đồng
W: a*X+b*Y; a*X; b*N+a*(N-Y)
E: Gọi $x,y$ là số bánh mỗi loại: $x+y\le{=N}$, $0\le x\le{=X}$, $0\le y\le{=Y}$. Xét các đỉnh miền nghiệm, $L={=a}x+{=b}y$ lớn nhất tại $({=X};{=N-X})$: $L={=a*X+b*(N-X)}$ nghìn đồng.
I: Tiệm bánh làm tối đa {=N} chiếc/ngày gồm {=p0} ($x$ chiếc) và {=p1} ($y$ chiếc), $x\le{=X}$, $y\le{=Y}$; lãi lần lượt {=a} và {=b} nghìn đồng/chiếc.
S: Hệ bất phương trình mô tả bài toán gồm $x+y\le {#N}$.
S: Lãi khi làm {=X} chiếc {=p0} và {=N-X} chiếc {=p1} là {#a*X+b*(N-X)} nghìn đồng.
S: Lãi lớn nhất đạt được khi làm {#X} chiếc {=p0}.
S?: Lãi lớn nhất đạt được khi chỉ làm {=p1}.

# 10|2|Bài 6.|VD|Đo khoảng cách qua hồ (định lí côsin)
V: a=200..800:10; b=200..800:10; g=[60,75,100,105,120]; h=[hồ Tây (Hà Nội)||hồ Xuân Hương (Đà Lạt)||hồ Gươm (Hà Nội)||hồ Biwa (Nhật Bản)||hồ Lu-xéc (Thuỵ Sĩ)]
Q: Để đo khoảng cách giữa hai điểm A, B ở hai bờ {=h}, người ta chọn điểm C đo được CA = {=a} m, CB = {=b} m và $\widehat{ACB}={=g}^\circ$. Khoảng cách AB bằng bao nhiêu mét (làm tròn đến hàng đơn vị)?
A: =sqrt(a*a+b*b-2*a*b*cos(g))|0|m
W: sqrt(a*a+b*b+2*a*b*cos(g)); sqrt(a*a+b*b); (a+b)/2
E: $AB^2=CA^2+CB^2-2\,CA\cdot CB\cos C$ nên $AB\approx{=sqrt(a*a+b*b-2*a*b*cos(g))|0}$ m.

# 10|2|Bài 6.|VD|Chiều cao công trình nổi tiếng
V: t=[tháp Eiffel (Pháp)/330||toà Landmark 81 (TP. Hồ Chí Minh)/461||tháp Tokyo Skytree (Nhật Bản)/634||toà Burj Khalifa (UAE)/828||tháp đôi Petronas (Ma-lai-xi-a)/452||tháp truyền hình CN (Ca-na-đa)/553]; a=[30,35,40,45,50,55,60]; d=round(t1/tan(a))
Q: Từ một điểm cách chân {=t0} {=d} m trên mặt đất phẳng, một người đo được góc nâng tới đỉnh công trình là {=a}°. Bỏ qua chiều cao người đo, chiều cao công trình khoảng bao nhiêu mét (làm tròn đến hàng đơn vị)?
A: =d*tan(a)|0|m
W: d*sin(a); d*cos(a); d/tan(a)
E: $h=d\tan\alpha={=d}\cdot\tan{=a}^\circ\approx{=d*tan(a)|0}$ m.

# 10|3|Bài 9.|VD|Vận tốc thực của ca nô (vectơ)
V: v=4..14; u=1..6; r=[sông Hồng||sông Mê Công||sông Hương||sông Sài Gòn||sông Đa-nuýp]
?: u<v
Q: Một ca nô qua {=r} với vận tốc riêng {=v} km/h theo hướng vuông góc với bờ, dòng nước chảy với vận tốc {=u} km/h. Độ lớn vận tốc thực của ca nô là bao nhiêu km/h (làm tròn hàng phần mười)?
A: =sqrt(v*v+u*u)|1|km/h
W: v+u; v-u; sqrt(v*v-u*u)
E: Hai vectơ vuông góc nên $|\vec v|=\sqrt{{=v}^2+{=u}^2}\approx{=sqrt(v*v+u*u)|1}$ km/h.

# 10|3|Bài 9.|VD|Hợp lực kéo thuyền
V: F=100..400:20; G=100..400:20; g=[60,90,120]
Q: Hai người cùng kéo một chiếc thuyền vào bờ bằng hai sợi dây, lực kéo lần lượt {=F} N và {=G} N, hai dây hợp với nhau góc {=g}°. Độ lớn hợp lực là bao nhiêu niutơn (làm tròn hàng đơn vị)?
A: =sqrt(F*F+G*G+2*F*G*cos(g))|0|N
W: F+G; sqrt(F*F+G*G-2*F*G*cos(g)); sqrt(F*F+G*G)
E: $|\vec F_1+\vec F_2|=\sqrt{F_1^2+F_2^2+2F_1F_2\cos\alpha}\approx{=sqrt(F*F+G*G+2*F*G*cos(g))|0}$ N.

# 10|4|Bài 12.|TH|Số đặc trưng – nhiệt độ các thành phố
V: c=[Hà Nội||Sa Pa||Đà Lạt||Xơ-un||Mát-xcơ-va||Xít-ni||Luân Đôn]; a=15..30; b=15..30; d=15..30; e=15..30; f=15..30
Q: Nhiệt độ cao nhất (°C) trong 5 ngày ở {=c} lần lượt là {=a}; {=b}; {=d}; {=e}; {=f}. Nhiệt độ trung bình của 5 ngày đó là bao nhiêu °C?
A: =(a+b+d+e+f)/5|1|°C
W: (a+b+d+e+f)/4; (max(a,b,d,e,f)+min(a,b,d,e,f))/2; med(a,b,d,e,f)+0.5
E: $\bar x=\dfrac{{=a}+{=b}+{=d}+{=e}+{=f}}{5}={=(a+b+d+e+f)/5|1}$.
I: Nhiệt độ cao nhất (°C) trong 5 ngày ở {=c}: {=a}; {=b}; {=d}; {=e}; {=f}.
S: Số trung bình của mẫu số liệu là {#(a+b+d+e+f)/5|1}.
S: Khoảng biến thiên của mẫu số liệu là {#max(a,b,d,e,f)-min(a,b,d,e,f)}.
S: Trung vị của mẫu số liệu là {#med(a,b,d,e,f)}.
S: Độ lệch chuẩn của mẫu số liệu là {#sd(a,b,d,e,f)|2}.

# 10|5|Bài 16.|VD|Hàm số bậc hai – quả bóng
V: v=[10,12,14,15,16,18,20]; h=1..3:0.5
Q: Một quả bóng được đá lên từ độ cao {=h} m, độ cao (mét) sau t giây là $h(t)=-5t^2+{=v}t+{=h}$. Độ cao lớn nhất quả bóng đạt được là bao nhiêu mét (làm tròn hàng phần mười)?
A: =h+v*v/20|1|m
W: v*v/20; h+v*v/10; h+v
E: Đỉnh parabol tại $t=\dfrac{{=v}}{10}={=v/10}$ s, $h_{\max}=h({=v/10})={=h+v*v/20|1}$ m.
I: Độ cao (mét) của một quả bóng sau t giây là $h(t)=-5t^2+{=v}t+{=h}$.
S: Quả bóng đạt độ cao lớn nhất tại thời điểm $t={#v/10}$ s.
S: Độ cao lớn nhất của quả bóng là {#h+v*v/20|2} m.
S: Tại $t=1$ s, quả bóng ở độ cao {#-5+v+h} m.
S!: Hàm số $h(t)$ đồng biến trên khoảng $\left(0;{=v/10}\right)$.

# 10|5|Bài 17.|VD|Cổng parabol – cầu vòm
V: w=[cổng trường/8||cầu vòm/40||mái vòm nhà thi đấu/60||cổng chào lễ hội/10]; H=4..20; x=1..3
?: 2*x<w1
Q: Một {=w0} có dạng parabol, khoảng cách hai chân là {=w1} m, chiều cao đỉnh là {=H} m. Tại điểm cách chân cổng {=x} m (theo phương ngang), chiều cao của vòm là bao nhiêu mét (làm tròn hàng phần mười)?
A: =4*H*x*(w1-x)/(w1*w1)|1|m
W: H*x/w1; H-4*H*x*(w1-x)/(w1*w1); 2*H*x/w1
E: Chọn hệ trục gốc tại một chân: $y=\dfrac{4H}{d^2}x(d-x)$ với $d={=w1}$. Thay $x={=x}$: $y\approx{=4*H*x*(w1-x)/(w1*w1)|1}$ m.

# 10|6|Bài 19.|TH|Khoảng cách trên bản đồ số
V: a=-8..8; b=-8..8; c=-8..8; d=-8..8
?: (a!=c||b!=d) && (a!=c && b!=d)
Q: Trên bản đồ số (đơn vị 1 km), trạm phát sóng ở A({=a}; {=b}), nhà văn hoá ở B({=c}; {=d}). Khoảng cách AB là bao nhiêu km (làm tròn hàng phần mười)?
A: =sqrt((c-a)**2+(d-b)**2)|1|km
W: abs(c-a)+abs(d-b); (c-a)**2+(d-b)**2; sqrt(abs(c-a)+abs(d-b))
E: $AB=\sqrt{{=(c-a)**2}+{=(d-b)**2}}\approx{=sqrt((c-a)**2+(d-b)**2)|1}$ km.

# 10|6|Bài 21.|VD|Vùng phủ sóng (đường tròn)
V: a=-5..5; b=-5..5; R=2..8; x=-9..9; y=-9..9
Q: Một trạm phát sóng đặt tại I({=a}; {=b}) phủ sóng trong bán kính {=R} km (đơn vị trục toạ độ 1 km). Một ngôi nhà ở M({=x}; {=y}) cách trạm bao nhiêu km (làm tròn hàng phần mười)?
A: =sqrt((x-a)**2+(y-b)**2)|1|km
W: sqrt((x-a)**2+(y-b)**2)+R; abs(x-a)+abs(y-b); (x-a)**2+(y-b)**2
E: $IM=\sqrt{(x_M-a)^2+(y_M-b)^2}\approx{=sqrt((x-a)**2+(y-b)**2)|1}$ km.
I: Trạm phát sóng tại I({=a}; {=b}) phủ sóng bán kính {=R} km; ngôi nhà ở M({=x}; {=y}).
S: Phương trình đường tròn biên vùng phủ sóng là $(x-{=a})^2+(y-{=b})^2={#R*R}$.
S: Khoảng cách IM bằng {#sqrt((x-a)**2+(y-b)**2)|1} km.
S!: Nếu $IM\le{=R}$ thì ngôi nhà nằm trong vùng phủ sóng.
S: Bình phương khoảng cách $IM^2$ bằng {#(x-a)**2+(y-b)**2}.

# 10|7|Bài 24.|TH|Giải đấu vòng tròn
V: n=4..20; k=[1,2]; g=[bóng đá||bóng chuyền||cờ vua||bóng bàn||e-sports]
Q: Một giải {=g} có {=n} đội thi đấu vòng tròn {=k===1?'một lượt':'hai lượt (lượt đi và lượt về)'}. Tổng số trận đấu là bao nhiêu?
A: =k*C(n,2)
W: n*(n-1)*k*2; C(n,2)+n; n*n
E: Mỗi cặp đội gặp nhau {=k} lần: $ {=k}\cdot C_{{=n}}^2={=k*C(n,2)}$ trận.

# 10|7|Bài 23.|TH|Đếm mã mở khoá
V: n=[3,4,5,6]
Q: Một mã mở khoá gồm {=n} chữ số (mỗi chữ số từ 0 đến 9, có thể lặp lại). Có bao nhiêu mã khác nhau có chữ số đầu tiên khác 0?
A: =9*10**(n-1)
W: 10**n; 9**n; A(10,n)
E: Chữ số đầu có 9 cách, mỗi chữ số còn lại 10 cách: $9\cdot10^{{=n-1}}={=9*10**(n-1)}$.

# 10|7|Bài 24.|VD|Chọn đội tuyển (tổ hợp)
V: a=5..12; b=4..10; k=2..4; m=1..3
Q: Một câu lạc bộ có {=a} bạn nam và {=b} bạn nữ. Có bao nhiêu cách chọn một đội gồm {=k} nam và {=m} nữ đi thi giao lưu quốc tế?
A: =C(a,k)*C(b,m)
W: C(a,k)+C(b,m); C(a+b,k+m); A(a,k)*A(b,m)
E: Theo quy tắc nhân: $C_{{=a}}^{{=k}}\cdot C_{{=b}}^{{=m}}={=C(a,k)}\cdot{=C(b,m)}={=C(a,k)*C(b,m)}$.

# 10|8|Bài 26.|TH|Xác suất bốc thăm
V: r=3..9; b=3..9
Q: Một hộp có {=r} quả bóng đỏ và {=b} quả bóng xanh. Lấy ngẫu nhiên đồng thời 2 quả. Xác suất để lấy được 2 quả cùng màu là (làm tròn hàng phần trăm)
A: =(C(r,2)+C(b,2))/C(r+b,2)|2
W: C(r,2)/C(r+b,2); r*b/C(r+b,2); (r*r+b*b)/((r+b)**2)
E: $P=\dfrac{C_{{=r}}^2+C_{{=b}}^2}{C_{{=r+b}}^2}=\dfrac{{=C(r,2)+C(b,2)}}{{=C(r+b,2)}}$.
I: Một hộp có {=r} quả bóng đỏ và {=b} quả bóng xanh, lấy ngẫu nhiên đồng thời 2 quả.
S: Số phần tử của không gian mẫu là {#C(r+b,2)}.
S: Xác suất lấy được 2 quả đỏ là {#C(r,2)/C(r+b,2)|2}.
S: Xác suất lấy được 2 quả khác màu là {#r*b/C(r+b,2)|2}.
S: Xác suất lấy được ít nhất 1 quả xanh là {#1-C(r,2)/C(r+b,2)|2}.

# 11|0|Bài 3.|VD|Vòng quay khổng lồ – hàm lượng giác
V: w=[London Eye (Anh)/130/30||Sun Wheel (Đà Nẵng)/110/15||Singapore Flyer/160/30||vòng quay Tempozan (Nhật Bản)/108/15]; R=round(w1/2); t=1..29
Q: Một cabin của {=w0} chuyển động tròn đều, độ cao (m) của cabin sau t phút là $h(t)={=R+2}-{=R}\cos\dfrac{2\pi t}{{=w2}}$. Độ cao của cabin tại thời điểm t = {=t} phút là bao nhiêu mét (làm tròn hàng phần mười)?
A: =R+2-R*cos(360*t/w2)|1|m
W: R+2+R*cos(360*t/w2); 2*R+2; R*cos(360*t/w2)
E: Thay $t={=t}$: $h={=R+2}-{=R}\cos\dfrac{2\pi\cdot{=t}}{{=w2}}\approx{=R+2-R*cos(360*t/w2)|1}$ m.
I: Độ cao (m) của một cabin trên {=w0} sau t phút là $h(t)={=R+2}-{=R}\cos\dfrac{2\pi t}{{=w2}}$.
S: Độ cao lớn nhất của cabin là {#2*R+2} m.
S: Độ cao nhỏ nhất của cabin là {#2} m.
S: Cabin quay hết một vòng trong {#w2} phút.
S: Tại thời điểm $t={=w2/2}$ phút, cabin ở độ cao {#2*R+2} m.

# 11|1|Bài 7.|VD|Cấp số nhân – lương tăng theo năm
V: a=8..15; p=[5,6,7,8,10]; n=3..10
Q: Một kĩ sư nhận lương tháng năm đầu là {=a} triệu đồng, mỗi năm lương tăng {=p}% so với năm trước. Lương tháng ở năm thứ {=n} là bao nhiêu triệu đồng (làm tròn hàng phần mười)?
A: =a*(1+p/100)**(n-1)|1|triệu đồng
W: a*(1+p/100)**n; a*(1+(n-1)*p/100); a*(1+n*p/100)
E: Lương các năm lập thành cấp số nhân $u_1={=a}$, $q={=1+p/100}$: $u_{{=n}}={=a}\cdot{=1+p/100}^{{=n-1}}\approx{=a*(1+p/100)**(n-1)|1}$.

# 11|1|Bài 7.|VD|Cấp số nhân – dân số và vi khuẩn
V: N=[1000,2000,5000]; k=[2,3]; h=[20,30,60]; t=1..6
Q: Một mẻ nuôi cấy ban đầu có {=N} vi khuẩn, cứ sau {=h} phút số vi khuẩn tăng gấp {=k} lần. Sau {=t*h} phút có bao nhiêu vi khuẩn?
A: =N*k**t
W: N*k*t; N*k**(t-1); N+k**t
E: Dãy số vi khuẩn là cấp số nhân công bội {=k}: $u={=N}\cdot{=k}^{{=t}}={=N*k**t}$.

# 11|1|Bài 6.|TH|Cấp số cộng – khán đài sân vận động
V: a=15..30; d=2..4; n=10..30; s=[sân Mỹ Đình||sân Thống Nhất||sân Wembley||sân vận động Lusail]
Q: Một khu khán đài của {=s} có {=n} hàng ghế, hàng đầu có {=a} ghế, mỗi hàng sau nhiều hơn hàng trước {=d} ghế. Tổng số ghế của khu khán đài là bao nhiêu?
A: =n*(2*a+(n-1)*d)/2
W: n*(a+(n-1)*d); a+(n-1)*d; n*(2*a+n*d)/2
E: $S_{{=n}}=\dfrac{{=n}\left(2\cdot{=a}+{=n-1}\cdot{=d}\right)}{2}={=n*(2*a+(n-1)*d)/2}$.
I: Khu khán đài có {=n} hàng ghế, hàng đầu {=a} ghế, mỗi hàng sau nhiều hơn hàng trước {=d} ghế.
S: Hàng cuối cùng có {#a+(n-1)*d} ghế.
S: Tổng số ghế là {#n*(2*a+(n-1)*d)/2}.
S: Hàng thứ năm có {#a+4*d} ghế.
S: Hàng thứ mười nhiều hơn hàng đầu {#9*d} ghế.

# 11|2|Bài 9.|VD|Số trung bình mẫu ghép nhóm – thời gian dùng mạng xã hội
V: a=2..10; b=5..15; c=5..15; d=1..8
Q: Thời gian dùng mạng xã hội mỗi ngày (giờ) của một nhóm học sinh: [0; 1): {=a} em; [1; 2): {=b} em; [2; 3): {=c} em; [3; 4): {=d} em. Thời gian trung bình của nhóm là bao nhiêu giờ (làm tròn hàng phần trăm)?
A: =(0.5*a+1.5*b+2.5*c+3.5*d)/(a+b+c+d)|2|giờ
W: (a+2*b+3*c+4*d)/(a+b+c+d); (1*b+2*c+3*d)/(a+b+c+d); (a+b+c+d)/4
E: Giá trị đại diện 0,5; 1,5; 2,5; 3,5: $\bar x=\dfrac{0{,}5\cdot{=a}+1{,}5\cdot{=b}+2{,}5\cdot{=c}+3{,}5\cdot{=d}}{{=a+b+c+d}}\approx{=(0.5*a+1.5*b+2.5*c+3.5*d)/(a+b+c+d)|2}$.

# 11|5|Bài 19.|VD|Thang Richter – so sánh năng lượng động đất|mc
V: e=[Nhật Bản năm 2011/9||Thổ Nhĩ Kỳ năm 2023/7.8||Nê-pan năm 2015/7.8||Chi-lê năm 2010/8.8||In-đô-nê-xi-a năm 2004/9.1]; m=4..6:0.5
Q: Năng lượng giải phóng của một trận động đất tỉ lệ với $10^{1,5M}$ (M là độ lớn theo thang Richter). Trận động đất ở {=e0} có độ lớn {=e1}, một trận khác có độ lớn {=m}. Năng lượng của trận ở {=e0} gấp khoảng bao nhiêu lần?
A: =10**(1.5*(e1-m))|0|lần
W: 10**(e1-m); 1.5*(e1-m); 10**(2*(e1-m))
E: Tỉ số năng lượng $=10^{1{,}5({=e1}-{=m})}\approx{=10**(1.5*(e1-m))|0}$.

# 11|5|Bài 19.|TH|Độ pH|mc
V: x=[nước chanh/2.4||cà phê đen/5||nước mưa axit/4.2||nước biển/8.1||giấm ăn/2.9||máu người/7.4||nước cất/7]
Q: Độ pH được tính bởi $\mathrm{pH}=-\log[\mathrm{H^+}]$. Một mẫu {=x0} có pH ≈ {=x1}. Nồng độ ion $\mathrm{H^+}$ của mẫu đó là
A: $10^{-{=x1}}$ mol/L
W: $10^{{=x1}}$ mol/L || $-{=x1}$ mol/L || $ {=x1}^{-10}$ mol/L || $10^{{=14-x1}}$ mol/L
E: $[\mathrm{H^+}]=10^{-\mathrm{pH}}=10^{-{=x1}}$ mol/L.

# 11|5|Bài 21.|VD|Lãi kép – thời gian gửi tiết kiệm
V: r=[5,5.5,6,6.5,7,7.5,8]; k=[1.5,2,3]
Q: Một người gửi tiết kiệm với lãi suất {=r}%/năm theo hình thức lãi kép. Sau ít nhất bao nhiêu năm số tiền (cả gốc và lãi) đạt tối thiểu {=k} lần số tiền ban đầu?
A: =ceil(log(k)/log(1+r/100))||năm
W: ceil(log(k)/log(1+r/100))+1; ceil(log(k)/log(1+r/100))-1; ceil(100*(k-1)/r)+2
E: $(1+{=r/100})^n\ge{=k}\Leftrightarrow n\ge\log_{{=1+r/100}}{=k}\approx{=log(k)/log(1+r/100)|2}$ nên $n={=ceil(log(k)/log(1+r/100))}$.

# 11|5|Bài 21.|VD|Âm lượng decibel
V: L=[60,70,80,90]; k=[2,10,100]
Q: Mức cường độ âm $L=10\log\dfrac{I}{I_0}$ (dB). Một con phố có mức cường độ âm {=L} dB. Nếu cường độ âm tăng gấp {=k} lần thì mức cường độ âm là bao nhiêu dB (làm tròn hàng phần mười)?
A: =L+10*log10(k)|1|dB
W: L*k; L+k; L+log10(k)
E: $L'=L+10\log{=k}\approx{=L+10*log10(k)|1}$ dB.

# 11|7|Bài 29.|TH|Biến cố độc lập – đá luân lưu
V: p=0.6..0.9:0.05; q=0.6..0.9:0.05
Q: Hai cầu thủ đá luân lưu, xác suất ghi bàn lần lượt là {=p} và {=q} (độc lập). Xác suất để có đúng một cầu thủ ghi bàn là
A: =p*(1-q)+(1-p)*q
W: p*q; 1-p*q; (1-p)*(1-q)
E: $P=p(1-q)+(1-p)q={=p*(1-q)+(1-p)*q}$.
I: Hai cầu thủ đá luân lưu độc lập, xác suất ghi bàn lần lượt là {=p} và {=q}.
S: Xác suất cả hai cùng ghi bàn là {#p*q}.
S: Xác suất không ai ghi bàn là {#(1-p)*(1-q)}.
S: Xác suất có ít nhất một người ghi bàn là {#1-(1-p)*(1-q)}.
S: Xác suất có đúng một người ghi bàn là {#p*(1-q)+(1-p)*q}.

# 11|8|Bài 31.|TH|Đạo hàm – vận tốc tức thời
V: a=2..4; b=2..9; c=1..9; t=1..5
Q: Một vật chuyển động có phương trình $s(t)={=a}t^3+{=b}t^2+{=c}t$ (s tính bằng mét, t tính bằng giây). Vận tốc tức thời của vật tại t = {=t} s là bao nhiêu m/s?
A: =3*a*t*t+2*b*t+c||m/s
W: a*t**3+b*t*t+c*t; 6*a*t+2*b; 3*a*t*t+b*t+c
E: $v(t)=s'(t)={=3*a}t^2+{=2*b}t+{=c}$ nên $v({=t})={=3*a*t*t+2*b*t+c}$ m/s.
I: Một vật chuyển động theo phương trình $s(t)={=a}t^3+{=b}t^2+{=c}t$ (m, s).
S: Vận tốc tại $t={=t}$ s là {#3*a*t*t+2*b*t+c} m/s.
S: Gia tốc tại $t={=t}$ s là {#6*a*t+2*b} m/s².
S: Quãng đường vật đi được sau {=t} s là {#a*t**3+b*t*t+c*t} m.
S: Vận tốc ban đầu của vật là {#c} m/s.

# 12|0|Bài 3.|VD|Tối ưu – hộp không nắp
V: a=[12,18,24,30,36,42,48,60]
Q: Từ một tấm bìa hình vuông cạnh {=a} cm, người ta cắt bỏ 4 hình vuông bằng nhau ở 4 góc rồi gấp thành hộp không nắp. Thể tích lớn nhất của hộp là bao nhiêu cm³?
A: =(a/6)*(a-a/3)**2|0|cm³
W: (a/4)*(a/2)**2; (a/3)**3; (a/6)*(a-a/6)**2
E: $V=x(a-2x)^2$, $V'=0\Rightarrow x=\dfrac a6={=a/6}$ cm, $V_{\max}={=(a/6)*(a-a/3)**2}$ cm³.
I: Cắt 4 hình vuông cạnh x (cm) ở 4 góc tấm bìa vuông cạnh {=a} cm rồi gấp thành hộp không nắp.
S: Thể tích hộp lớn nhất khi $x={#a/6}$ cm.
S: Thể tích lớn nhất của hộp là {#(a/6)*(a-a/3)**2} cm³.
S: Khi thể tích lớn nhất, đáy hộp là hình vuông cạnh {#2*a/3} cm.
S?: Thể tích lớn nhất đạt được khi $x=\dfrac a4$.

# 12|0|Bài 3.|VD|Định giá bán để lợi nhuận lớn nhất
V: c=20..40; a=100..240; b=2..4; ct=[Đà Nẵng||Huế||Cần Thơ||Ô-sa-ka||Băng Cốc]
?: a/b>c+10
Q: Một cửa hàng ở {=ct} nhập bánh với giá {=c} nghìn đồng/chiếc. Nếu bán với giá p nghìn đồng/chiếc thì mỗi ngày bán được $({=a}-{=b}p)$ chiếc. Để lợi nhuận mỗi ngày lớn nhất, giá bán p là bao nhiêu nghìn đồng (làm tròn hàng phần mười)?
A: =(a/b+c)/2|1|nghìn đồng
W: a/(2*b); a/b; c+a/(4*b)
E: $L(p)=(p-{=c})({=a}-{=b}p)$, $L'(p)={=a+b*c}-{=2*b}p=0\Rightarrow p\approx{=(a/b+c)/2|1}$.

# 12|1|Bài 7.|TH|Toạ độ trong không gian – flycam
V: x=-20..20; y=-20..20; z=5..40
Q: Trong hệ toạ độ Oxyz (đơn vị mét) gắn với một sân vận động, flycam ở vị trí M({=x}; {=y}; {=z}), người điều khiển đứng tại gốc O. Khoảng cách từ flycam đến người điều khiển là bao nhiêu mét (làm tròn hàng phần mười)?
A: =sqrt(x*x+y*y+z*z)|1|m
W: abs(x)+abs(y)+z; sqrt(x*x+y*y); x*x+y*y+z*z
E: $OM=\sqrt{{=x}^2+{=y}^2+{=z}^2}\approx{=sqrt(x*x+y*y+z*z)|1}$ m.

# 12|3|Bài 13.|TH|Tích phân – quãng đường ô tô điện
V: a=2..6; b=5..15; T=3..10
Q: Một ô tô điện tăng tốc với vận tốc $v(t)={=a}t+{=b}$ (m/s). Quãng đường ô tô đi được trong {=T} giây đầu là bao nhiêu mét?
A: =a*T*T/2+b*T||m
W: a*T*T+b*T; a*T+b; (a*T+b)*T
E: $s=\displaystyle\int_0^{{=T}}({=a}t+{=b})\,dt={=a*T*T/2+b*T}$ m.

# 12|3|Bài 13.|VD|Tích phân – lượng nước chảy vào bể
V: a=1..4; b=2..10; T=[5,10,15,20]
Q: Tốc độ nước chảy vào một bể chứa là $r(t)={=a}t+{=b}$ (lít/phút). Lượng nước chảy vào bể trong {=T} phút đầu là bao nhiêu lít?
A: =a*T*T/2+b*T||lít
W: a*T+b; a*T*T+b*T; (a*T+b)*T/2
E: $V=\displaystyle\int_0^{{=T}}r(t)\,dt={=a*T*T/2+b*T}$ lít.

# 12|5|Bài 19.|VD|Công thức Bayes – xét nghiệm nhanh
V: p=[1,2,3,4,5]; s=[90,95,98,99]; f=[2,3,5,8]
Q: Một bệnh có tỉ lệ mắc {=p}% trong cộng đồng. Bộ xét nghiệm nhanh cho kết quả dương tính ở {=s}% người mắc bệnh và dương tính giả ở {=f}% người không mắc bệnh. Một người có kết quả dương tính, xác suất người đó thực sự mắc bệnh là (làm tròn hàng phần trăm)
A: =p*s/(p*s+(100-p)*f)|2
W: s/100; p*s/10000; 1-f/100
E: $P(B\mid D)=\dfrac{{=p/100}\cdot{=s/100}}{{=p/100}\cdot{=s/100}+{=1-p/100}\cdot{=f/100}}\approx{=p*s/(p*s+(100-p)*f)|2}$.
I: Tỉ lệ mắc bệnh {=p}%; xét nghiệm dương tính ở {=s}% người bệnh và dương tính giả ở {=f}% người không bệnh. Gọi B: “mắc bệnh”, D: “dương tính”.
S: $P(D\mid B)={#s/100}$.
S: $P(D)={#(p*s+(100-p)*f)/10000}$.
S: $P(B\mid D)\approx{#p*s/(p*s+(100-p)*f)|2}$.
S!: Dù xét nghiệm khá chính xác, xác suất thực sự mắc bệnh khi dương tính vẫn có thể thấp nếu bệnh hiếm.

# 12|5|Bài 18.|TH|Xác suất có điều kiện – khảo sát học sinh
V: n=[200,300,400,500]; a=40..60; b=30..70
Q: Khảo sát {=n} học sinh: {=a}% là nữ; trong số nữ có {=b}% tham gia câu lạc bộ tiếng Anh. Chọn ngẫu nhiên một học sinh, biết đó là nữ, xác suất bạn đó tham gia câu lạc bộ là
A: =b/100
W: a*b/10000; a/100; 1-b/100
E: $P(A\mid N)={=b}\%={=b/100}$ (đề cho trực tiếp tỉ lệ trong nhóm nữ).

# 10|1|Bài 3.|TH|Bất phương trình bậc nhất hai ẩn – gói cước điện thoại
V: a=[1000,1200,1500]; b=[200,300,500]; M=[100000,150000,200000]; x=10..100:5; y=50..400:10
Q: Một gói cước tính {=a} đồng/phút gọi và {=b} đồng/tin nhắn. Một học sinh muốn chi tiêu không quá {=M} đồng/tháng. Nếu tháng này bạn gọi {=x} phút và nhắn {=y} tin thì tổng chi phí là bao nhiêu đồng?
A: =a*x+b*y||đồng
W: a*y+b*x; a*x; (a+b)*(x+y)
E: Chi phí $T={=a}\cdot{=x}+{=b}\cdot{=y}={=a*x+b*y}$ đồng.
I: Gọi x là số phút gọi, y là số tin nhắn; chi phí không quá {=M} đồng với giá {=a} đồng/phút và {=b} đồng/tin nhắn.
S!: Bài toán được mô tả bởi bất phương trình $ {=a}x+{=b}y\le{=M}$.
S: Với x = {=x}, y = {=y}, tổng chi phí là {#a*x+b*y} đồng.
S!: {=a*x+b*y<=M?'Cặp ('+x+'; '+y+') thoả mãn điều kiện chi tiêu.':'Cặp ('+x+'; '+y+') không thoả mãn điều kiện chi tiêu.'}
S: Nếu chỉ gọi điện (không nhắn tin), bạn gọi được tối đa {#Math.floor(M/a)} phút.

# 10|2|Bài 6.|TH|Diện tích mảnh đất tam giác
V: a=20..120; b=20..120; C=[30,45,60,90,120,135,150]
Q: Một mảnh vườn hình tam giác có hai cạnh dài {=a} m và {=b} m, góc xen giữa hai cạnh bằng {=C}°. Diện tích mảnh vườn là bao nhiêu m² (làm tròn hàng đơn vị)?
A: =0.5*a*b*sin(C)|0|m²
W: a*b*sin(C); 0.5*a*b*cos(C)+0.5*a*b; 0.5*a*b
E: $S=\dfrac12ab\sin C=\dfrac12\cdot{=a}\cdot{=b}\cdot\sin{=C}^\circ\approx{=0.5*a*b*sin(C)|0}$ m².
I: Mảnh vườn tam giác có hai cạnh {=a} m, {=b} m, góc xen giữa {=C}°.
S: Diện tích mảnh vườn khoảng {#0.5*a*b*sin(C)|0} m².
S: Cạnh còn lại dài khoảng {#sqrt(a*a+b*b-2*a*b*cos(C))|1} m.
S: Chu vi mảnh vườn khoảng {#a+b+sqrt(a*a+b*b-2*a*b*cos(C))|1} m.
S!: Với hai cạnh cố định, diện tích lớn nhất khi góc xen giữa bằng 90°.

# 10|4|Bài 13.|VD|Phương sai và độ lệch chuẩn – điểm kiểm tra
V: a=4..10; b=4..10; c=4..10; d=4..10; e=4..10; f=4..10
Q: Điểm kiểm tra của 6 bạn trong nhóm học tập là {=a}; {=b}; {=c}; {=d}; {=e}; {=f}. Phương sai của mẫu số liệu là (làm tròn hàng phần trăm)
A: =sd(a,b,c,d,e,f)**2|2
W: sd(a,b,c,d,e,f); sd(a,b,c,d,e,f)**2*6/5; (max(a,b,c,d,e,f)-min(a,b,c,d,e,f))/2
E: $\bar x={=mean(a,b,c,d,e,f)|2}$; $s^2=\dfrac16\sum(x_i-\bar x)^2\approx{=sd(a,b,c,d,e,f)**2|2}$.
I: Điểm kiểm tra của 6 bạn: {=a}; {=b}; {=c}; {=d}; {=e}; {=f}.
S: Điểm trung bình là {#mean(a,b,c,d,e,f)|2}.
S: Trung vị là {#med(a,b,c,d,e,f)}.
S: Độ lệch chuẩn là {#sd(a,b,c,d,e,f)|2}.
S: Khoảng biến thiên là {#max(a,b,c,d,e,f)-min(a,b,c,d,e,f)}.

# 11|4|Bài 15.|VD|Tổng cấp số nhân lùi vô hạn – quả bóng nảy
V: h=[1,2,3,4,5,6,8,10]; k=[0.5,0.6,0.7,0.75,0.8,0.9]
Q: Thả một quả bóng từ độ cao {=h} m, mỗi lần chạm đất bóng nảy lên bằng {=k} lần độ cao trước đó. Tổng quãng đường bóng di chuyển cho đến khi dừng hẳn là bao nhiêu mét (làm tròn hàng phần mười)?
A: =h+2*h*k/(1-k)|1|m
W: h/(1-k); 2*h/(1-k); h+h*k/(1-k)
E: $S=h+2(hk+hk^2+\dots)=h+\dfrac{2hk}{1-k}\approx{=h+2*h*k/(1-k)|1}$ m.
I: Bóng thả từ độ cao {=h} m, mỗi lần nảy lên bằng {=k} lần độ cao trước.
S: Độ cao lần nảy thứ nhất là {#h*k} m.
S: Độ cao lần nảy thứ ba là {#h*k**3|3} m.
S: Tổng quãng đường bóng di chuyển là {#h+2*h*k/(1-k)|1} m.
S!: Các độ cao nảy lên lập thành cấp số nhân lùi vô hạn.

# 11|6|Bài 25.|TH|Đường chéo căn phòng (hình hộp chữ nhật)
V: a=3..12:0.5; b=3..10:0.5; c=2.5..4.5:0.5
Q: Một căn phòng dạng hình hộp chữ nhật có chiều dài {=a} m, chiều rộng {=b} m, chiều cao {=c} m. Độ dài đường chéo của căn phòng (từ góc sàn đến góc trần đối diện) là bao nhiêu mét (làm tròn hàng phần trăm)?
A: =sqrt(a*a+b*b+c*c)|2|m
W: sqrt(a*a+b*b); a+b+c; sqrt(a*a+b*b+c*c)/2
E: $d=\sqrt{a^2+b^2+c^2}=\sqrt{ {=a*a}+{=b*b}+{=c*c}}\approx{=sqrt(a*a+b*b+c*c)|2}$ m.
I: Căn phòng hình hộp chữ nhật kích thước {=a} m × {=b} m × {=c} m.
S: Đường chéo sàn nhà dài khoảng {#sqrt(a*a+b*b)|2} m.
S: Đường chéo căn phòng dài khoảng {#sqrt(a*a+b*b+c*c)|2} m.
S: Thể tích căn phòng là {#a*b*c} m³.
S: Diện tích sàn là {#a*b} m².

# 11|8|Bài 32.|TH|Tiếp tuyến của parabol
V: a=-3..3; b=-6..6; c=-5..5; x0=-3..3
?: a!==0
Q: Cho hàm số $y={=a}x^2+{=b}x+{=c}$. Hệ số góc của tiếp tuyến với đồ thị tại điểm có hoành độ $x_0={=x0}$ là
A: =2*a*x0+b
W: a*x0*x0+b*x0+c; 2*a*x0; a*x0+b
E: $y'={=2*a}x+{=b}$ nên $k=y'({=x0})={=2*a*x0+b}$.
I: Cho hàm số $y={=a}x^2+{=b}x+{=c}$ và điểm có hoành độ $x_0={=x0}$ trên đồ thị.
S: Tung độ của tiếp điểm là {#a*x0*x0+b*x0+c}.
S: Hệ số góc của tiếp tuyến là {#2*a*x0+b}.
S!: Tiếp tuyến có phương trình $y=y'(x_0)(x-x_0)+y_0$.
S: Hoành độ đỉnh của parabol là {#-b/(2*a)|2}.

# 12|0|Bài 1.|VD|Cực trị của hàm số bậc ba
V: p=1..6; q=-10..10
Q: Cho hàm số $f(x)=x^3-{=3*p*p}x+{=q}$. Giá trị cực đại của hàm số là
A: =-(p**3)+3*p*p*p+q
W: p**3-3*p*p*p+q; q; 2*p**3
E: $f'(x)=3x^2-{=3*p*p}=0\Leftrightarrow x=\pm{=p}$; cực đại tại $x=-{=p}$: $f(-{=p})={=-(p**3)+3*p*p*p+q}$.
I: Cho hàm số $f(x)=x^3-{=3*p*p}x+{=q}$.
S: Hàm số đạt cực đại tại $x={#-p}$.
S: Giá trị cực tiểu của hàm số là {#p**3-3*p*p*p+q}.
S!: Hàm số nghịch biến trên khoảng $(-{=p};{=p})$.
S: Tổng hai giá trị cực trị là {#2*q}.

# 12|4|Bài 15.|TH|Khoảng cách từ điểm đến mặt phẳng
V: a=-4..4; b=-4..4; c=1..4; d=-10..10; x=-5..5; y=-5..5; z=-5..5
?: (a!==0||b!==0) && a*x+b*y+c*z+d!==0
Q: Trong không gian Oxyz, khoảng cách từ điểm M({=x}; {=y}; {=z}) đến mặt phẳng $(P): {=a}x+{=b}y+{=c}z+{=d}=0$ là (làm tròn hàng phần trăm)
A: =abs(a*x+b*y+c*z+d)/sqrt(a*a+b*b+c*c)|2
W: abs(a*x+b*y+c*z+d); abs(a*x+b*y+c*z+d)/(a*a+b*b+c*c); abs(a*x+b*y+c*z)/sqrt(a*a+b*b+c*c)
E: $d=\dfrac{|{=a}\cdot{=x}+{=b}\cdot{=y}+{=c}\cdot{=z}+{=d}|}{\sqrt{ {=a*a}+{=b*b}+{=c*c}}}\approx{=abs(a*x+b*y+c*z+d)/sqrt(a*a+b*b+c*c)|2}$.

# 12|1|Bài 8.|TH|Tích vô hướng và góc giữa hai vectơ trong không gian
V: a=-5..5; b=-5..5; c=-5..5; d=-5..5; e=-5..5; f=-5..5
?: (a||b||c)&&(d||e||f)
Q: Trong không gian Oxyz, cho $\vec u=({=a};{=b};{=c})$ và $\vec v=({=d};{=e};{=f})$. Tích vô hướng $\vec u\cdot\vec v$ bằng
A: =a*d+b*e+c*f
W: a*d+b*e-c*f; a*e+b*d+c*f; (a+d)+(b+e)+(c+f)
E: $\vec u\cdot\vec v={=a}\cdot{=d}+{=b}\cdot{=e}+{=c}\cdot{=f}={=a*d+b*e+c*f}$.
I: Cho $\vec u=({=a};{=b};{=c})$ và $\vec v=({=d};{=e};{=f})$.
S: $\vec u\cdot\vec v={#a*d+b*e+c*f}$.
S: $|\vec u|\approx{#sqrt(a*a+b*b+c*c)|2}$.
S: Góc giữa hai vectơ khoảng {#Math.acos((a*d+b*e+c*f)/(sqrt(a*a+b*b+c*c)*sqrt(d*d+e*e+f*f)))*180/PI|1}°.
S!: {=a*d+b*e+c*f===0?'Hai vectơ vuông góc với nhau.':'Hai vectơ không vuông góc với nhau.'}

# 10|8|Bài 27.|TH|Xác suất gieo hai con xúc xắc
V: s=3..11
Q: Gieo đồng thời hai con xúc xắc cân đối. Xác suất để tổng số chấm bằng {=s} là (làm tròn hàng phần trăm)
A: =(6-abs(s-7))/36|2
W: 1/11; (6-abs(s-7))/12; s/36
E: Số kết quả có tổng {=s}: {=6-abs(s-7)}; $P=\dfrac{ {=6-abs(s-7)}}{36}\approx{=(6-abs(s-7))/36|2}$.
I: Gieo đồng thời hai con xúc xắc cân đối.
S: Số phần tử của không gian mẫu là {#36}.
S: Xác suất tổng số chấm bằng {=s} là {#(6-abs(s-7))/36|2}.
S: Xác suất tổng số chấm lớn hơn {=s} là {#[0,0,0,33,30,26,21,15,10,6,3,1,0][s]/36|2}.
S!: Tổng 7 là tổng có xác suất xuất hiện lớn nhất.

# 10|7|Bài 30.|TH|Thống kê – số trung bình và khoảng biến thiên
V: a=4..10; b=4..10; c=4..10; d=4..10; e=4..10; m=[điểm kiểm tra Toán||số giờ tự học mỗi tuần||số cây xanh mỗi tổ trồng được||số cuốn sách mỗi bạn đọc trong tháng||số lần tham gia hoạt động tình nguyện]
?: max(a,b,c,d,e)-min(a,b,c,d,e)>=2 && abs((a+e)/2-(a+b+c+d+e)/5)>0.15
Q: Thống kê {=m} của 5 bạn học sinh được kết quả: {=a}; {=b}; {=c}; {=d}; {=e}. Số trung bình của mẫu số liệu là
A: =(a+b+c+d+e)/5|1
W: (a+b+c+d+e)/4; (a+b+c+d+e)/5+1; (a+e)/2
E: $\overline x=\dfrac{ {=a}+{=b}+{=c}+{=d}+{=e}}{5}={=(a+b+c+d+e)/5|1}$.
Q: Thống kê {=m} của 5 bạn học sinh được kết quả: {=a}; {=b}; {=c}; {=d}; {=e}. Khoảng biến thiên của mẫu số liệu là
A: =max(a,b,c,d,e)-min(a,b,c,d,e)
W: max(a,b,c,d,e)-min(a,b,c,d,e)+1; max(a,b,c,d,e)-min(a,b,c,d,e)+2; max(a,b,c,d,e)
E: $R=x_{\max}-x_{\min}={=max(a,b,c,d,e)}-{=min(a,b,c,d,e)}={=max(a,b,c,d,e)-min(a,b,c,d,e)}$.
I: Thống kê {=m} của 5 bạn học sinh được kết quả: {=a}; {=b}; {=c}; {=d}; {=e}.
S: Số trung bình của mẫu số liệu bằng {#(a+b+c+d+e)/5|1}.
S: Khoảng biến thiên của mẫu số liệu bằng {#max(a,b,c,d,e)-min(a,b,c,d,e)}.
S!: Khoảng biến thiên chỉ phụ thuộc vào giá trị lớn nhất và giá trị nhỏ nhất của mẫu số liệu.
S?: Khoảng biến thiên được tính bằng tổng của giá trị lớn nhất và giá trị nhỏ nhất.

# 10|6|Bài 31.|VD|Tổ hợp – chọn ban cán sự lớp
V: b=12..25; g=12..25
Q: Lớp 10A có {=b} học sinh nam và {=g} học sinh nữ. Có bao nhiêu cách chọn 1 lớp trưởng, 1 lớp phó và 1 thủ quỹ (ba bạn khác nhau)?
A: =A(b+g,3)
W: C(b+g,3); 3*(b+g); (b+g)**2
E: Mỗi cách chọn là một chỉnh hợp chập 3 của {=b+g} phần tử: $A_{ {=b+g}}^3={=A(b+g,3)}$.
Q: Lớp 10A có {=b} học sinh nam và {=g} học sinh nữ. Có bao nhiêu cách chọn 3 bạn đi dự hội trại, trong đó có ít nhất 1 bạn nữ?
A: =C(b+g,3)-C(b,3)
W: C(b+g,3); C(g,3); g*C(b,2)
E: Lấy số cách chọn 3 bạn bất kì trừ số cách chọn 3 bạn toàn nam: $C_{ {=b+g}}^3-C_{ {=b}}^3={=C(b+g,3)-C(b,3)}$.
I: Lớp 10A có {=b} học sinh nam và {=g} học sinh nữ.
S: Số cách chọn 3 bạn bất kì là {#C(b+g,3)}.
S: Số cách chọn 3 bạn đều là nam là {#C(b,3)}.
S: Số cách chọn một lớp trưởng là bạn nữ là {#g}.
S!: Chọn 3 bạn và phân công 3 chức vụ khác nhau là bài toán chỉnh hợp.

# 11|1|Bài 30.|VD|Cấp số nhân – gửi tiết kiệm lãi kép
V: p=[50,80,100,120,150,200,250,300]; ls=[4.5,5,5.5,6,6.5,7]; n=2..8
Q: Bác An gửi {=p} triệu đồng vào ngân hàng với lãi suất {=ls}%/năm theo hình thức lãi kép (tiền lãi mỗi năm được cộng vào vốn). Sau {=n} năm, bác An nhận được bao nhiêu triệu đồng (làm tròn hàng phần mười)?
A: =p*(1+ls/100)**n|1|triệu đồng
W: p*(1+n*ls/100); p*(1+ls/100)**(n-1); p*(1+ls/100)**(n+1)
E: Số tiền sau mỗi năm lập thành cấp số nhân công bội $q=1+\dfrac{ {=ls}}{100}$: $T={=p}\cdot(1+{=ls/100})^{ {=n}}\approx{=p*(1+ls/100)**n|1}$ triệu đồng.
I: Bác An gửi {=p} triệu đồng với lãi suất {=ls}%/năm theo hình thức lãi kép trong {=n} năm.
S: Số tiền sau năm thứ nhất là {#p*(1+ls/100)|2} triệu đồng.
S: Dãy số tiền sau mỗi năm là cấp số nhân có công bội {#1+ls/100|3}.
S: Sau {=n} năm, số tiền nhận được khoảng {#p*(1+ls/100)**n|1} triệu đồng.
S!: Với cùng số vốn, lãi suất và thời gian (từ 2 năm trở lên), gửi theo lãi kép nhận được nhiều tiền hơn lãi đơn.

# 11|3|Bài 31.|VD|Hàm số mũ – sự sinh sản của vi khuẩn
V: nb=[100,200,500,1000,2000]; tg=[10,15,20,30]; t=[60,90,120,150,180]
?: t%tg==0 && t/tg>=3 && t/tg<=12
Q: Trong điều kiện nuôi cấy thích hợp, một mẫu vi khuẩn ban đầu có {=nb} tế bào, cứ sau {=tg} phút số lượng tăng gấp đôi. Sau {=t} phút, số tế bào vi khuẩn là
A: =nb*2**(t/tg)
W: nb*2**(t/tg-1); nb*2**(t/tg+1); nb*t/tg
E: Số lần nhân đôi $k=\dfrac{ {=t}}{ {=tg}}={=t/tg}$; $N={=nb}\cdot2^{ {=t/tg}}={=nb*2**(t/tg)}$.
I: Một mẫu vi khuẩn ban đầu có {=nb} tế bào, cứ sau {=tg} phút số lượng tăng gấp đôi.
S: Sau {=tg} phút có {#2*nb} tế bào.
S: Sau {=t} phút có {#nb*2**(t/tg)} tế bào.
S!: Số tế bào vi khuẩn theo thời gian được mô tả bởi một hàm số mũ.
S?: Số tế bào vi khuẩn sau mỗi {=tg} phút lập thành một cấp số cộng.

# 12|4|Bài 30.|TH|Mẫu số liệu ghép nhóm – số trung bình
V: a=2..12; b=5..15; c=5..15; d=2..10; m=[thời gian tự học (giờ/ngày)||thời gian tập thể dục (giờ/tuần)||quãng đường đi bộ (km/ngày)||thời gian đọc sách (giờ/tuần)]
Q: Khảo sát {=m} của một nhóm học sinh được kết quả: nhóm $[0;2)$ có {=a} bạn; nhóm $[2;4)$ có {=b} bạn; nhóm $[4;6)$ có {=c} bạn; nhóm $[6;8)$ có {=d} bạn. Số trung bình của mẫu số liệu ghép nhóm là (làm tròn hàng phần trăm)
A: =(a+3*b+5*c+7*d)/(a+b+c+d)|2
W: (2*a+4*b+6*c+8*d)/(a+b+c+d); (a+3*b+5*c+7*d)/4; (a+3*b+5*c+7*d)/(a+b+c+d)+1
E: Giá trị đại diện các nhóm: 1; 3; 5; 7. $\overline x=\dfrac{1\cdot{=a}+3\cdot{=b}+5\cdot{=c}+7\cdot{=d}}{ {=a+b+c+d}}\approx{=(a+3*b+5*c+7*d)/(a+b+c+d)|2}$.
I: Khảo sát {=m} của một nhóm học sinh: nhóm $[0;2)$ có {=a} bạn; $[2;4)$ có {=b} bạn; $[4;6)$ có {=c} bạn; $[6;8)$ có {=d} bạn.
S: Cỡ mẫu là {#a+b+c+d}.
S: Khoảng biến thiên của mẫu số liệu ghép nhóm là {#8}.
S: Số trung bình của mẫu số liệu khoảng {#(a+3*b+5*c+7*d)/(a+b+c+d)|2}.
S: Giá trị đại diện của nhóm $[4;6)$ là {#5}.

# 12|0|Bài 31.|VD|Tối ưu – làm hộp không nắp từ tấm bìa
V: a=[12,18,24,30,36,42,48,54,60]
Q: Từ một tấm bìa hình vuông cạnh {=a} cm, người ta cắt bỏ bốn hình vuông bằng nhau ở bốn góc rồi gấp thành một chiếc hộp không nắp. Cạnh hình vuông bị cắt bỏ bằng bao nhiêu cm thì thể tích hộp lớn nhất?
A: =a/6||cm
W: a/4; a/3; a/8
E: $V(x)=x({=a}-2x)^2$, $0<x<{=a/2}$; $V'(x)=({=a}-2x)({=a}-6x)=0\Rightarrow x={=a/6}$ cm.
Q: Từ một tấm bìa hình vuông cạnh {=a} cm, người ta cắt bỏ bốn hình vuông bằng nhau ở bốn góc rồi gấp thành một chiếc hộp không nắp. Thể tích lớn nhất của hộp là bao nhiêu cm³?
A: =2*a**3/27||cm³
W: a**3/27; a**3/16; 4*a**3/27
E: Đạt tại $x={=a/6}$: $V_{\max}={=a/6}\cdot({=a}-{=a/3})^2={=2*a**3/27}$ cm³.
I: Từ tấm bìa hình vuông cạnh {=a} cm, cắt bỏ bốn hình vuông cạnh $x$ cm ở bốn góc rồi gấp thành hộp không nắp.
S!: Thể tích hộp là $V(x)=x({=a}-2x)^2$ với $0<x<{=a/2}$.
S: Thể tích hộp lớn nhất khi $x={#a/6}$ cm.
S: Thể tích lớn nhất của hộp là {#2*a**3/27} cm³.
S?: Hàm số $V(x)$ đồng biến trên khoảng $(0;{=a/2})$.

# 11|4|Bài 32.|VD|Đạo hàm – vận tốc tức thời
V: a=1..6; b=1..12; t=1..10; u=[mét||cm]
Q: Một chất điểm chuyển động thẳng có phương trình $s(t)={=a}t^2+{=b}t$ (trong đó $t$ tính bằng giây, $s$ tính bằng {=u}). Vận tốc tức thời của chất điểm tại thời điểm $t={=t}$ s là bao nhiêu {=u}/s?
A: =2*a*t+b
W: a*t*t+b*t; a*t+b; 2*a*t
E: $v(t)=s'(t)={=2*a}t+{=b}\Rightarrow v({=t})={=2*a*t+b}$ {=u}/s.
I: Chất điểm chuyển động thẳng theo phương trình $s(t)={=a}t^2+{=b}t$ ($t$: giây, $s$: {=u}).
S: Vận tốc tức thời tại $t={=t}$ s là {#2*a*t+b} {=u}/s.
S: Quãng đường đi được sau {=t} giây đầu là {#a*t*t+b*t} {=u}.
S: Gia tốc của chất điểm là {#2*a} {=u}/s².
S!: Vận tốc tức thời là đạo hàm của hàm quãng đường theo thời gian.

# 12|1|Bài 32.|VD|Tích phân – quãng đường từ vận tốc
V: a=1..8; b=2..20; tt=2..10
Q: Một ô tô chuyển động với vận tốc $v(t)={=a}t+{=b}$ (m/s), trong đó $t$ là thời gian tính bằng giây. Quãng đường ô tô đi được trong {=tt} giây đầu tiên là bao nhiêu mét?
A: =a*tt*tt/2+b*tt||m
W: a*tt*tt+b*tt; a*tt+b; a*tt*tt/2
E: $s=\displaystyle\int_0^{ {=tt}}({=a}t+{=b})\,dt=\left.\left(\dfrac{ {=a}t^2}{2}+{=b}t\right)\right|_0^{ {=tt}}={=a*tt*tt/2+b*tt}$ m.
I: Ô tô chuyển động với vận tốc $v(t)={=a}t+{=b}$ (m/s).
S: Vận tốc của ô tô tại thời điểm $t={=tt}$ s là {#a*tt+b} m/s.
S: Quãng đường đi được trong {=tt} giây đầu là {#a*tt*tt/2+b*tt} m.
S: Gia tốc của ô tô là {#a} m/s².
S!: Quãng đường bằng tích phân của vận tốc theo thời gian (khi vận tốc không âm).

# 12|2|Bài 33.|TH|Khoảng cách giữa hai điểm trong không gian
V: a=-5..5; b=-5..5; c=-5..5; d=-5..5; e=-5..5; f=-5..5
?: (a-d)**2+(b-e)**2+(c-f)**2>0
Q: Trong không gian $Oxyz$, cho hai điểm $A({=a};{=b};{=c})$ và $B({=d};{=e};{=f})$. Độ dài đoạn thẳng $AB$ bằng (làm tròn hàng phần trăm)
A: =sqrt((a-d)**2+(b-e)**2+(c-f)**2)|2
W: (a-d)**2+(b-e)**2+(c-f)**2; abs(a-d)+abs(b-e)+abs(c-f); sqrt((a+d)**2+(b+e)**2+(c+f)**2)
E: $AB=\sqrt{({=d-a})^2+({=e-b})^2+({=f-c})^2}=\sqrt{ {=(a-d)**2+(b-e)**2+(c-f)**2}}\approx{=sqrt((a-d)**2+(b-e)**2+(c-f)**2)|2}$.
I: Trong không gian $Oxyz$, cho $A({=a};{=b};{=c})$ và $B({=d};{=e};{=f})$.
S: Toạ độ trung điểm của $AB$ có hoành độ bằng {#(a+d)/2}.
S: $AB^2={#(a-d)**2+(b-e)**2+(c-f)**2}$.
S: Vectơ $\overrightarrow{AB}$ có hoành độ bằng {#d-a}.
S: Độ dài $AB$ khoảng {#sqrt((a-d)**2+(b-e)**2+(c-f)**2)|2}.

# 10|4|Bài 32.|VD|Hàm số bậc hai – độ cao lớn nhất của quả bóng
V: v=[6,8,10,12,14,16,18,20,22,24]; h=[0.5,1,1.2,1.5,1.8,2]
Q: Một quả bóng được ném thẳng đứng lên từ độ cao {=h} m với vận tốc ban đầu {=v} m/s. Độ cao của bóng sau $t$ giây là $h(t)=-5t^2+{=v}t+{=h}$ (m). Độ cao lớn nhất bóng đạt được là bao nhiêu mét?
A: =h+v*v/20||m
W: h+v*v/10; v*v/20; h+v/10
E: Đỉnh parabol tại $t=\dfrac{ {=v}}{10}={=v/10}$ s; $h_{\max}=-5\cdot{=v/10}^2+{=v}\cdot{=v/10}+{=h}={=h+v*v/20}$ m.
I: Độ cao của quả bóng sau $t$ giây là $h(t)=-5t^2+{=v}t+{=h}$ (m).
S: Bóng đạt độ cao lớn nhất tại thời điểm $t={#v/10}$ s.
S: Độ cao lớn nhất của bóng là {#h+v*v/20} m.
S: Độ cao của bóng tại thời điểm ném là {#h} m.
S!: Đồ thị của hàm số $h(t)$ là một phần của parabol có bề lõm quay xuống dưới.
`,
li: String.raw`
# 10|1|Bài 7.|TH|Tốc độ trung bình – chạy marathon
V: t0=2..5; t1=0..55:5
Q: Một vận động viên hoàn thành cự li marathon 42,195 km trong {=t0} giờ {=t1} phút. Tốc độ trung bình của vận động viên là bao nhiêu km/h (làm tròn hàng phần mười)?
A: =42.195/(t0+t1/60)|1|km/h
W: 42.195/(t0+t1/100); 42.195/t0; 42.195/(t0+t1/60)/3.6
E: $v=\dfrac{s}{t}=\dfrac{42{,}195}{{=t0+t1/60|4}}\approx{=42.195/(t0+t1/60)|1}$ km/h.
Q: Một vận động viên hoàn thành cự li marathon 42,195 km trong {=t0} giờ {=t1} phút. Nếu giữ nguyên tốc độ trung bình đó, vận động viên chạy 10 km hết bao nhiêu phút (làm tròn hàng đơn vị)?
A: =10/(42.195/(t0+t1/60))*60|0|phút
W: 10/(42.195/(t0+t1/60)); (t0*60+t1)/4; (t0*60+t1)/10
E: $t=\dfrac{10}{v}\cdot60\approx{=10/(42.195/(t0+t1/60))*60|0}$ phút.

# 10|1|Bài 9.|TH|Tàu cao tốc các nước
V: c=[Shinkansen (Nhật Bản)/320||TGV (Pháp)/300||tàu cao tốc Bắc Kinh – Thượng Hải/350||ICE (Đức)/300||AVE (Tây Ban Nha)/310||KTX (Hàn Quốc)/305]; d=100..800:20
Q: Một đoàn tàu {=c0} chạy với tốc độ trung bình {=c1} km/h. Thời gian để đi quãng đường {=d} km là bao nhiêu phút (làm tròn hàng đơn vị)?
A: =d/c1*60|0|phút
W: d/c1*100; d/c1; c1/d*60
E: $t=\dfrac{{=d}}{{=c1}}$ h $\approx{=d/c1*60|0}$ phút.
V: tm=round(d/c1*60)
Q: Một đoàn tàu {=c0} đi quãng đường {=d} km hết {=tm} phút. Tốc độ trung bình của đoàn tàu là bao nhiêu km/h (làm tròn hàng đơn vị)?
A: =d/(tm/60)|0|km/h
W: d/tm; d/(tm/60)/3.6; tm/d*60
E: $v=\dfrac{ {=d}}{ {=tm}/60}\approx{=d/(tm/60)|0}$ km/h.
I: Đoàn tàu {=c0} chạy đều với tốc độ {=c1} km/h trên quãng đường {=d} km.
S: Thời gian tàu chạy hết quãng đường là {#d/c1|2} giờ.
S: Trong 30 phút tàu đi được {#c1/2} km.
S: Tốc độ của tàu bằng {#c1/3.6|1} m/s.
S!: Nếu tốc độ tăng gấp đôi thì thời gian chạy hết quãng đường giảm một nửa.

# 10|1|Bài 9.|VD|Quãng đường phanh ô tô
V: v=36..108:6; a=3..8:0.5
Q: Một ô tô đang chạy với tốc độ {=v} km/h thì phanh gấp, chuyển động chậm dần đều với gia tốc có độ lớn {=a} m/s². Quãng đường ô tô đi thêm được đến khi dừng hẳn là bao nhiêu mét (làm tròn hàng phần mười)?
A: =(v/3.6)**2/(2*a)|1|m
W: v*v/(2*a); (v/3.6)**2/a; (v/3.6)/a
E: $v_0={=v/3.6}$ m/s, $s=\dfrac{v_0^2}{2a}\approx{=(v/3.6)**2/(2*a)|1}$ m.
I: Một ô tô đang chạy {=v} km/h thì phanh, chuyển động chậm dần đều với gia tốc có độ lớn {=a} m/s² đến khi dừng.
S: Tốc độ ban đầu của ô tô là {#v/3.6} m/s.
S: Thời gian phanh là {#v/3.6/a|1} s.
S: Quãng đường phanh là {#(v/3.6)**2/(2*a)|1} m.
S!: Nếu tốc độ ban đầu tăng gấp đôi (gia tốc không đổi) thì quãng đường phanh tăng gấp 4 lần.
Q: Một ô tô đang chạy với tốc độ {=v} km/h thì phanh gấp, chuyển động chậm dần đều với gia tốc có độ lớn {=a} m/s². Thời gian từ lúc phanh đến khi dừng hẳn là bao nhiêu giây (làm tròn hàng phần mười)?
A: =v/3.6/a|1|s
W: v/a; v/3.6*a; v/3.6/a/2
E: $t=\dfrac{v_0}{a}=\dfrac{ {=v/3.6}}{ {=a}}\approx{=v/3.6/a|1}$ s.

# 10|1|Bài 12.|VD|Ném ngang từ vách đá
V: h=[5,20,45,80,125,180]; v=3..30; p=[vách đá ở vịnh Hạ Long||mỏm đá ở Gành Đá Đĩa||vách đá ở bờ biển Mô-hơ (Ai-len)||đỉnh đèo Hải Vân]
Q: Từ một {=p} cao {=h} m so với mặt nước, một hòn đá được ném ngang với tốc độ {=v} m/s. Lấy g = 10 m/s², bỏ qua sức cản. Tầm xa của hòn đá là bao nhiêu mét?
A: =v*sqrt(h/5)|1|m
W: v*sqrt(2*h); v*h/10; v*sqrt(h/10)
E: $t=\sqrt{\dfrac{2h}{g}}={=sqrt(h/5)}$ s, $L=v_0t={=v*sqrt(h/5)|1}$ m.
Q: Từ độ cao {=h} m, một hòn đá được ném ngang với tốc độ {=v} m/s (g = 10 m/s², bỏ qua sức cản). Thời gian hòn đá rơi đến mặt nước là bao nhiêu giây (làm tròn hàng phần mười)?
A: =sqrt(h/5)|1|s
W: sqrt(2*h); h/v; sqrt(h/10)
E: $t=\sqrt{\dfrac{2h}{g}}\approx{=sqrt(h/5)|1}$ s (không phụ thuộc $v_0$).
Q: Từ độ cao {=h} m, một hòn đá được ném ngang với tốc độ {=v} m/s (g = 10 m/s², bỏ qua sức cản). Tốc độ của hòn đá ngay trước khi chạm mặt nước là bao nhiêu m/s (làm tròn hàng phần mười)?
A: =sqrt(v*v+20*h)|1|m/s
W: v+sqrt(20*h); sqrt(20*h); sqrt(v*v+10*h)
E: $v=\sqrt{v_0^2+2gh}=\sqrt{ {=v*v}+{=20*h}}\approx{=sqrt(v*v+20*h)|1}$ m/s.
I: Một hòn đá được ném ngang với tốc độ {=v} m/s từ độ cao {=h} m (g = 10 m/s², bỏ qua sức cản).
S: Thời gian rơi của hòn đá là {#sqrt(h/5)|1} s.
S: Tầm xa của hòn đá là {#v*sqrt(h/5)|1} m.
S: Tốc độ chạm mặt nước là {#sqrt(v*v+20*h)|1} m/s.
S!: Thời gian rơi không phụ thuộc vào tốc độ ném ngang.

# 10|2|Bài 15.|VD|Cân trong thang máy
V: m=40..80; a=0.5..2:0.5; d=[lên/1||xuống/-1]
Q: Một người khối lượng {=m} kg đứng trên cân đặt trong thang máy đang chuyển động nhanh dần đều đi {=d0} với gia tốc {=a} m/s² (g = 10 m/s²). Lực người đó nén lên cân là bao nhiêu niutơn?
A: =m*(10+d1*a)||N
W: m*(10-d1*a); m*10; m*a
E: Chọn chiều dương theo gia tốc: $N=m(g{=d1>0?'+':'-'}a)={=m*(10+d1*a)}$ N.
I: Một người khối lượng {=m} kg đứng trên cân trong thang máy đang chuyển động nhanh dần đều đi {=d0} với gia tốc {=a} m/s² (g = 10 m/s²).
S: Trọng lượng của người là {#m*10} N.
S: Số chỉ của cân ứng với lực nén {#m*(10+d1*a)} N.
S!: Khi thang máy chuyển động thẳng đều, lực nén lên cân bằng trọng lượng của người.
S: Độ chênh lệch giữa lực nén và trọng lượng là {#m*a} N.

# 10|2|Bài 21.|TH|Cân bằng bập bênh (momen lực)
V: m1=20..50; d1=1..2:0.5; m2=20..50
Q: Hai bạn ngồi trên bập bênh: bạn A nặng {=m1} kg ngồi cách trục quay {=d1} m. Bạn B nặng {=m2} kg phải ngồi cách trục bao nhiêu mét để bập bênh cân bằng (làm tròn hàng phần trăm)?
A: =m1*d1/m2|2|m
W: m2*d1/m1; (m1+m2)*d1/m2; d1*2
E: Quy tắc momen: $m_1d_1=m_2d_2\Rightarrow d_2={=m1*d1/m2|2}$ m.
I: Bạn A ({=m1} kg) ngồi cách trục bập bênh {=d1} m; bạn B ({=m2} kg) ngồi ở phía bên kia để bập bênh cân bằng (g = 10 m/s²).
S: Momen trọng lực của bạn A đối với trục là {#m1*10*d1} N·m.
S: Bạn B ngồi cách trục {#m1*d1/m2|2} m.
S!: Bập bênh cân bằng khi tổng momen lực làm quay theo hai chiều bằng nhau.
S?: Bạn nặng hơn phải ngồi xa trục quay hơn bạn nhẹ.

# 10|3|Bài 24.|TH|Công suất cần cẩu
V: m=[200,500,800,1000,1500]; h=10..40; t=10..60
Q: Một cần cẩu nâng đều kiện hàng {=m} kg lên cao {=h} m trong {=t} s (g = 10 m/s²). Công suất trung bình của cần cẩu là bao nhiêu kW (làm tròn hàng phần mười)?
A: =m*10*h/t/1000|1|kW
W: m*h/t/1000; m*10*h/1000; m*10*h/t/100
E: $P=\dfrac{A}{t}=\dfrac{mgh}{t}=\dfrac{{=m*10*h}}{{=t}}\approx{=m*10*h/t/1000|1}$ kW.
Q: Một cần cẩu nâng đều kiện hàng {=m} kg lên cao {=h} m (g = 10 m/s²). Công của lực nâng là bao nhiêu kJ?
A: =m*10*h/1000||kJ
W: m*h/1000; m*10*h; m*10*h/100
E: $A=mgh={=m}\cdot10\cdot{=h}={=m*10*h}$ J $={=m*10*h/1000}$ kJ.
I: Cần cẩu nâng đều kiện hàng {=m} kg lên cao {=h} m trong {=t} s (g = 10 m/s²).
S: Công của lực nâng là {#m*10*h} J.
S: Công suất trung bình của cần cẩu là {#m*10*h/t/1000|1} kW.
S: Nếu nâng trong thời gian bằng một nửa thì công suất là {#m*10*h/t/500|1} kW.
S!: Công của lực nâng bằng độ tăng thế năng trọng trường của kiện hàng.

# 10|3|Bài 25.|VD|Công suất nhà máy thuỷ điện
V: d=[Hoà Bình/88||Sơn La/97||Tam Hiệp (Trung Quốc)/80||Itaipu (Bra-xin – Pa-ra-goay)/118||Lai Châu/90||Trị An/50]; Q=100..600:20; H=80..95
Q: Tại nhà máy thuỷ điện {=d0}, nước chảy qua một tổ máy với lưu lượng {=Q} m³/s từ độ cao khoảng {=d1} m (số liệu gần đúng). Hiệu suất tổ máy {=H}%. Công suất điện của tổ máy là bao nhiêu MW (g = 10 m/s², khối lượng riêng nước 1000 kg/m³, làm tròn hàng đơn vị)?
A: =H/100*1000*10*Q*d1/1e6|0|MW
W: 1000*10*Q*d1/1e6; H*Q*d1/1e6; H/100*Q*d1/1000
E: $P=H\cdot\rho gQh={=H/100}\cdot1000\cdot10\cdot{=Q}\cdot{=d1}\approx{=H/100*1000*10*Q*d1/1e6|0}$ MW.
Q: Một tổ máy của nhà máy thuỷ điện {=d0} có công suất {=H/100*1000*10*Q*d1/1e6|0} MW. Nếu hoạt động liên tục 24 giờ thì sản xuất được bao nhiêu MWh điện?
A: =round(H/100*1000*10*Q*d1/1e6)*24||MWh
W: round(H/100*1000*10*Q*d1/1e6)*60; round(H/100*1000*10*Q*d1/1e6)*24*60; round(H/100*1000*10*Q*d1/1e6)/24
E: $A=Pt={=round(H/100*1000*10*Q*d1/1e6)}\cdot24$ MWh.

# 10|4|Bài 29.|VD|Va chạm mềm của hai toa tàu
V: m1=1..8; v1=1..12; m2=1..8
Q: Một toa xe khối lượng {=m1} tấn chạy với tốc độ {=v1} m/s đến va chạm và móc vào toa xe {=m2} tấn đang đứng yên. Tốc độ của hai toa ngay sau va chạm là bao nhiêu m/s (làm tròn hàng phần trăm)?
A: =m1*v1/(m1+m2)|2|m/s
W: m1*v1/m2; v1/2; (m1+m2)*v1/m1
E: Bảo toàn động lượng: $m_1v_1=(m_1+m_2)v\Rightarrow v={=m1*v1/(m1+m2)|2}$ m/s.
I: Toa xe {=m1} tấn chạy {=v1} m/s va chạm và móc vào toa xe {=m2} tấn đang đứng yên.
S: Động lượng của hệ trước va chạm là {#m1*1000*v1} kg·m/s.
S: Tốc độ hai toa ngay sau va chạm là {#m1*v1/(m1+m2)|2} m/s.
S!: Động lượng của hệ được bảo toàn trong va chạm.
S!: Động năng của hệ giảm sau va chạm.
Q: Toa xe {=m1} tấn chạy {=v1} m/s va chạm và móc vào toa xe {=m2} tấn đang đứng yên. Phần động năng bị mất (chuyển hoá thành nhiệt, biến dạng) là bao nhiêu kJ (làm tròn hàng phần mười)?
A: =0.5*m1*1000*v1**2*(m2/(m1+m2))/1000|1|kJ
W: 0.5*m1*1000*v1**2/1000; 0.5*m1*1000*v1**2*(m1/(m1+m2))/1000; m1*v1**2
E: $\Delta W=\dfrac12m_1v_1^2-\dfrac12(m_1+m_2)v^2=\dfrac12m_1v_1^2\cdot\dfrac{m_2}{m_1+m_2}\approx{=0.5*m1*1000*v1**2*(m2/(m1+m2))/1000|1}$ kJ.

# 10|5|Bài 32.|VD|Lực hướng tâm khi vào cua
V: m=800..2000:100; v=[36,45,54,63,72]; r=50..200:10
Q: Một ô tô khối lượng {=m} kg chạy qua khúc cua tròn bán kính {=r} m với tốc độ {=v} km/h. Lực hướng tâm tác dụng lên xe có độ lớn bao nhiêu niutơn (làm tròn hàng đơn vị)?
A: =m*(v/3.6)**2/r|0|N
W: m*v*v/r; m*(v/3.6)/r; m*(v/3.6)**2/(2*r)
E: $F_{ht}=\dfrac{mv^2}{r}=\dfrac{{=m}\cdot{=v/3.6}^2}{{=r}}\approx{=m*(v/3.6)**2/r|0}$ N.
V: mu=0.3..0.8:0.1
Q: Một ô tô vào khúc cua tròn bán kính {=r} m trên mặt đường nằm ngang, hệ số ma sát nghỉ giữa lốp và mặt đường là {=mu} (g = 10 m/s²). Tốc độ tối đa để xe không bị trượt là bao nhiêu km/h (làm tròn hàng đơn vị)?
A: =sqrt(mu*10*r)*3.6|0|km/h
W: sqrt(mu*10*r); mu*10*r; sqrt(10*r)*3.6
E: $\mu mg=\dfrac{mv^2}{r}\Rightarrow v=\sqrt{\mu gr}\approx{=sqrt(mu*10*r)|1}$ m/s $\approx{=sqrt(mu*10*r)*3.6|0}$ km/h.
I: Ô tô {=m} kg chạy qua khúc cua tròn bán kính {=r} m với tốc độ {=v} km/h trên đường nằm ngang.
S: Gia tốc hướng tâm của xe là {#(v/3.6)**2/r|2} m/s².
S: Lực hướng tâm tác dụng lên xe là {#m*(v/3.6)**2/r|0} N.
S!: Lực ma sát nghỉ giữa lốp và mặt đường đóng vai trò lực hướng tâm.
S: Nếu tốc độ tăng gấp đôi thì lực hướng tâm tăng {#4} lần.

# 10|6|Bài 34.|TH|Áp suất khi lặn biển
V: h=5..60; p=[vịnh Nha Trang||đảo Phú Quốc||rạn san hô Great Barrier (Ô-xtrây-li-a)||biển Đỏ]
Q: Một thợ lặn ở độ sâu {=h} m dưới mặt nước tại {=p}. Biết khối lượng riêng nước biển 1030 kg/m³, g = 9,8 m/s², áp suất khí quyển 1,01·10⁵ Pa. Áp suất toàn phần tác dụng lên thợ lặn là bao nhiêu kPa (làm tròn hàng đơn vị)?
A: =(101000+1030*9.8*h)/1000|0|kPa
W: 1030*9.8*h/1000; 101+h; (101000+1030*h)/1000
E: $p=p_0+\rho gh=1{,}01\cdot10^5+1030\cdot9{,}8\cdot{=h}\approx{=(101000+1030*9.8*h)/1000|0}$ kPa.
I: Một thợ lặn ở độ sâu {=h} m dưới mặt biển (khối lượng riêng nước biển 1030 kg/m³, g = 9,8 m/s², áp suất khí quyển 1,01·10⁵ Pa).
S: Áp suất do cột nước biển gây ra là {#1030*9.8*h/1000|0} kPa.
S: Áp suất toàn phần tác dụng lên thợ lặn là {#(101000+1030*9.8*h)/1000|0} kPa.
S!: Áp suất chất lỏng tăng theo độ sâu.
S?: Áp suất ở độ sâu {=h} m nhỏ hơn áp suất khí quyển.

# 10|6|Bài 33.|TH|Độ cứng lò xo
V: m=100..1000:50; x=1..15
Q: Treo vật khối lượng {=m} g vào một lò xo thì lò xo dãn {=x} cm (g = 10 m/s²). Độ cứng của lò xo là bao nhiêu N/m?
A: =m/1000*10/(x/100)||N/m
W: m*10/x; m/1000*10/x; m/x
E: $k=\dfrac{mg}{\Delta l}=\dfrac{{=m/1000}\cdot10}{{=x/100}}={=m/1000*10/(x/100)}$ N/m.
V: M=100..1000:50
Q: Treo vật {=m} g vào lò xo thì lò xo dãn {=x} cm. Nếu treo vật {=M} g vào lò xo đó (trong giới hạn đàn hồi) thì lò xo dãn bao nhiêu cm (làm tròn hàng phần mười)?
A: =M/m*x|1|cm
W: m/M*x; M/m; x+M/100
E: Độ dãn tỉ lệ thuận với khối lượng vật: $\Delta l'={=x}\cdot\dfrac{ {=M}}{ {=m}}\approx{=M/m*x|1}$ cm.
I: Treo vật khối lượng {=m} g vào lò xo thì lò xo dãn {=x} cm (g = 10 m/s²).
S: Lực đàn hồi của lò xo khi vật cân bằng là {#m/1000*10} N.
S: Độ cứng của lò xo là {#m/1000*10/(x/100)} N/m.
S!: Trong giới hạn đàn hồi, lực đàn hồi tỉ lệ thuận với độ biến dạng.
S: Khi treo vật {=2*m} g, lò xo dãn {#2*x} cm.

# 11|0|Bài 2.|TH|Chu kì con lắc đơn
V: L=0.2..5:0.1
Q: Một con lắc đơn có chiều dài {=L} m dao động nhỏ tại nơi có g = 9,8 m/s². Chu kì dao động nhỏ của nó là bao nhiêu giây (làm tròn hàng phần mười)?
A: =2*PI*sqrt(L/9.8)|1|s
W: 2*PI*sqrt(9.8/L); PI*sqrt(L/9.8); sqrt(L/9.8)
E: $T=2\pi\sqrt{\dfrac{l}{g}}=2\pi\sqrt{\dfrac{{=L}}{9{,}8}}\approx{=2*PI*sqrt(L/9.8)|1}$ s.
Q: Một con lắc đơn có chiều dài {=L} m dao động nhỏ tại nơi có g = 9,8 m/s². Tần số dao động là bao nhiêu Hz (làm tròn hàng phần trăm)?
A: =1/(2*PI*sqrt(L/9.8))|2|Hz
W: 2*PI*sqrt(L/9.8); sqrt(9.8/L); 1/sqrt(L/9.8)
E: $f=\dfrac{1}{2\pi}\sqrt{\dfrac gl}\approx{=1/(2*PI*sqrt(L/9.8))|2}$ Hz.
V: T0=[1,1.2,1.5,2,2.5,3,4]
Q: Để con lắc đơn dao động nhỏ với chu kì {=T0} s tại nơi có g = 9,8 m/s² thì chiều dài dây treo phải là bao nhiêu mét (làm tròn hàng phần trăm)?
A: =9.8*T0*T0/(4*PI*PI)|2|m
W: 9.8*T0/(2*PI); T0*T0/(4*PI*PI); 9.8*T0*T0/(2*PI)
E: $l=\dfrac{gT^2}{4\pi^2}\approx{=9.8*T0*T0/(4*PI*PI)|2}$ m.

# 11|0|Bài 3.|VD|Dao động điều hoà – tốc độ cực đại
V: A=1..20; T=[0.2,0.25,0.4,0.5,0.8,1,1.25,1.6,2,2.5]
Q: Một vật dao động điều hoà với biên độ {=A} cm và chu kì {=T} s. Tốc độ cực đại của vật là bao nhiêu cm/s (làm tròn hàng phần mười)?
A: =2*PI/T*A|1|cm/s
W: A/T; 2*PI*T*A; (2*PI/T)**2*A
E: $\omega=\dfrac{2\pi}{T}$, $v_{\max}=\omega A\approx{=2*PI/T*A|1}$ cm/s.
I: Một vật dao động điều hoà với biên độ {=A} cm và chu kì {=T} s.
S: Tần số góc của dao động là {#2*PI/T|2} rad/s.
S: Tốc độ cực đại của vật là {#2*PI/T*A|1} cm/s.
S: Gia tốc cực đại của vật là {#(2*PI/T)**2*A|0} cm/s².
S: Tần số dao động là {#1/T} Hz.

# 11|1|Bài 9.|TH|Bước sóng trong các môi trường
V: w=[âm thanh trong không khí/340||âm thanh trong nước/1500||siêu âm trong mô mềm cơ thể/1540||sóng địa chấn P trong vỏ Trái Đất/6000||âm thanh trong thép/5000]; f=50..2000:50
Q: Tốc độ truyền {=w0} khoảng {=w1} m/s. Một sóng có tần số {=f} Hz truyền trong môi trường đó có bước sóng bao nhiêu mét (làm tròn hàng phần trăm)?
A: =w1/f|2|m
W: f/w1; w1*f/1000; w1/f/2
E: $\lambda=\dfrac{v}{f}=\dfrac{{=w1}}{{=f}}\approx{=w1/f|2}$ m.
I: Một sóng có tần số {=f} Hz truyền trong môi trường có tốc độ {=w1} m/s ({=w0}).
S: Bước sóng của sóng là {#w1/f|2} m.
S: Chu kì của sóng là {#1/f|4} s.
S!: Tần số của sóng không đổi khi sóng truyền từ môi trường này sang môi trường khác.
S?: Sóng âm truyền được trong chân không.

# 11|1|Bài 12.|VD|Sóng dừng trên dây đàn guitar
V: L=0.5..0.9:0.05; v=150..450:10; n=1..5
Q: Một dây đàn guitar dài {=L} m, hai đầu cố định, tốc độ truyền sóng trên dây {=v} m/s. Tần số sóng dừng trên dây có {=n} bụng sóng là bao nhiêu Hz (làm tròn hàng đơn vị)?
A: =n*v/(2*L)|0|Hz
W: n*v/L; v/(2*L)+n; n*v/(4*L)
E: $f=\dfrac{nv}{2l}=\dfrac{{=n}\cdot{=v}}{2\cdot{=L}}\approx{=n*v/(2*L)|0}$ Hz.
Q: Một dây đàn guitar dài {=L} m, hai đầu cố định, tốc độ truyền sóng trên dây {=v} m/s. Tần số âm cơ bản (họa âm bậc 1) của dây là bao nhiêu Hz (làm tròn hàng đơn vị)?
A: =v/(2*L)|0|Hz
W: v/L; v/(4*L); 2*v/L
E: $f_1=\dfrac{v}{2l}\approx{=v/(2*L)|0}$ Hz.

# 11|2|Bài 16.|VD|Lực Coulomb
V: q1=1..9; q2=1..9; r=[3,5,10,20,30]
Q: Hai điện tích điểm $q_1={=q1}\cdot10^{-6}$ C và $q_2=-{=q2}\cdot10^{-6}$ C đặt cách nhau {=r} cm trong chân không ($k=9\cdot10^9$ N·m²/C²). Độ lớn lực tương tác giữa chúng là bao nhiêu niutơn (làm tròn hàng phần trăm)?
A: =9e9*q1*q2*1e-12/(r/100)**2|2|N
W: 9e9*q1*q2*1e-12/(r/100); 9e9*q1*q2*1e-12/(r/100)**2*2; 9e9*q1*q2*1e-12/(r/100)**2/10
E: $F=k\dfrac{|q_1q_2|}{r^2}=9\cdot10^9\cdot\dfrac{{=q1*q2}\cdot10^{-12}}{{=r/100}^2}\approx{=9e9*q1*q2*1e-12/(r/100)**2|2}$ N.
Q: Một điện tích điểm $q={=q1}\cdot10^{-6}$ C đặt trong chân không. Cường độ điện trường do nó gây ra tại điểm cách nó {=r} cm là bao nhiêu V/m (làm tròn hàng đơn vị)?
A: =9e9*q1*1e-6/(r/100)**2|0|V/m
W: 9e9*q1*1e-6/(r/100); 9e9*q1*1e-6/r**2; 9e9*q1*1e-6/(r/100)**2/2
E: $E=k\dfrac{|q|}{r^2}=9\cdot10^9\cdot\dfrac{ {=q1}\cdot10^{-6}}{ {=r/100}^2}\approx{=9e9*q1*1e-6/(r/100)**2|0}$ V/m.
I: Hai điện tích điểm $q_1={=q1}\cdot10^{-6}$ C và $q_2=-{=q2}\cdot10^{-6}$ C đặt cách nhau {=r} cm trong chân không.
S: Lực tương tác giữa hai điện tích có độ lớn {#9e9*q1*q2*1e-12/(r/100)**2|2} N.
S!: Hai điện tích này hút nhau.
S: Nếu khoảng cách tăng gấp đôi thì lực tương tác giảm {#4} lần.
S?: Lực tương tác tỉ lệ thuận với khoảng cách giữa hai điện tích.

# 11|2|Bài 21.|TH|Năng lượng tụ điện – máy khử rung tim
V: C=20..200:10; U=1000..3000:100
Q: Máy khử rung tim dùng tụ điện có điện dung {=C} μF được tích điện đến hiệu điện thế {=U} V. Năng lượng tụ điện dự trữ là bao nhiêu jun?
A: =C*1e-6*U*U/2||J
W: C*1e-6*U*U; C*1e-6*U/2; C*U*U/2/1000
E: $W=\dfrac12CU^2=\dfrac12\cdot{=C}\cdot10^{-6}\cdot{=U}^2={=C*1e-6*U*U/2}$ J.
Q: Tụ điện có điện dung {=C} μF được tích điện đến hiệu điện thế {=U} V. Điện tích của tụ là bao nhiêu mC?
A: =C*U/1000||mC
W: C*U; C*U/1e6; C/U
E: $Q=CU={=C}\cdot10^{-6}\cdot{=U}={=C*U/1000}\cdot10^{-3}$ C.

# 11|3|Bài 24.|TH|Tiền điện của máy điều hoà
V: P=[750,900,1000,1200,1500,1800,2000,2500]; h=1..10; g=[2500,2600,2800,3000,3200]
Q: Một máy điều hoà công suất {=P} W hoạt động trung bình {=h} giờ mỗi ngày. Với giá điện {=g} đồng/kWh, tiền điện của máy trong 30 ngày là bao nhiêu nghìn đồng (làm tròn hàng đơn vị)?
A: =P/1000*h*30*g/1000|0|nghìn đồng
W: P/1000*h*g/1000; P/1000*h*30*g/100; P/1000*h*7*g/1000
E: Điện năng $A={=P/1000}\cdot{=h}\cdot30={=P/1000*h*30}$ kWh; tiền điện $\approx{=P/1000*h*30*g/1000|0}$ nghìn đồng.
I: Máy điều hoà công suất {=P} W hoạt động trung bình {=h} giờ/ngày; giá điện {=g} đồng/kWh.
S: Điện năng tiêu thụ mỗi ngày là {#P/1000*h} kWh.
S: Điện năng tiêu thụ trong 30 ngày là {#P/1000*h*30} kWh.
S: Tiền điện trong 30 ngày khoảng {#P/1000*h*30*g/1000|0} nghìn đồng.
S!: Tắt thiết bị khi không sử dụng giúp tiết kiệm điện năng.

# 11|3|Bài 23.|VD|Mạch điện mắc song song
V: R1=2..20; R2=2..20; U=[6,9,12,24]
Q: Hai điện trở $R_1={=R1}\ \Omega$ và $R_2={=R2}\ \Omega$ mắc song song vào hiệu điện thế {=U} V. Cường độ dòng điện trong mạch chính là bao nhiêu ampe (làm tròn hàng phần trăm)?
A: =U/R1+U/R2|2|A
W: U/(R1+R2); U/R1; U/R2
E: $I=I_1+I_2=\dfrac{{=U}}{{=R1}}+\dfrac{{=U}}{{=R2}}\approx{=U/R1+U/R2|2}$ A.
I: Hai điện trở $R_1={=R1}\ \Omega$ và $R_2={=R2}\ \Omega$ mắc song song vào hiệu điện thế {=U} V.
S: Điện trở tương đương của đoạn mạch là {#R1*R2/(R1+R2)|2} Ω.
S: Cường độ dòng điện qua $R_1$ là {#U/R1|2} A.
S: Cường độ dòng điện mạch chính là {#U/R1+U/R2|2} A.
S: Công suất tiêu thụ của toàn mạch là {#U*U*(R1+R2)/(R1*R2)|1} W.

# 11|3|Bài 25.|VD|Nguồn điện có điện trở trong
V: E=[3,4.5,6,9,12]; r=0.5..2:0.5; R=2..12
Q: Một nguồn điện có suất điện động {=E} V, điện trở trong {=r} Ω được nối với điện trở ngoài R = {=R} Ω. Hiệu điện thế giữa hai cực của nguồn là bao nhiêu vôn (làm tròn hàng phần trăm)?
A: =E*R/(R+r)|2|V
W: E*r/(R+r); E/(R+r); E*(R+r)/R
E: $I=\dfrac{\mathcal E}{R+r}$, $U=IR=\dfrac{{=E}\cdot{=R}}{{=R+r}}\approx{=E*R/(R+r)|2}$ V.
Q: Nguồn điện có suất điện động {=E} V, điện trở trong {=r} Ω nối với điện trở ngoài R = {=R} Ω. Cường độ dòng điện trong mạch là bao nhiêu ampe (làm tròn hàng phần trăm)?
A: =E/(R+r)|2|A
W: E/R; E/r; E*(R+r)
E: $I=\dfrac{\mathcal E}{R+r}=\dfrac{ {=E}}{ {=R+r}}\approx{=E/(R+r)|2}$ A.
I: Nguồn điện ($\mathcal E={=E}$ V, $r={=r}$ Ω) nối với điện trở R = {=R} Ω.
S: Cường độ dòng điện trong mạch là {#E/(R+r)|2} A.
S: Hiệu điện thế giữa hai cực nguồn là {#E*R/(R+r)|2} V.
S: Công suất tiêu thụ ở mạch ngoài là {#E*E*R/(R+r)**2|2} W.
S!: Khi tăng R thì hiệu điện thế mạch ngoài tăng.

# 12|0|Bài 4.|VD|Ấm siêu tốc đun nước
V: m=1..3:0.5; t0=20..35; P=[1500,1800,2000,2200]; H=[80,85,90]
Q: Một ấm siêu tốc công suất {=P} W đun sôi {=m} lít nước từ {=t0} °C ở áp suất tiêu chuẩn. Biết nhiệt dung riêng của nước 4200 J/(kg·K), hiệu suất ấm {=H}%. Thời gian đun là bao nhiêu giây (làm tròn hàng đơn vị)?
A: =m*4200*(100-t0)/(P*H/100)|0|s
W: m*4200*(100-t0)/P; m*4200*100/(P*H/100); m*4200*(100-t0)*H/100/P
E: $Q=mc\Delta t={=m*4200*(100-t0)}$ J; $t=\dfrac{Q}{HP}\approx{=m*4200*(100-t0)/(P*H/100)|0}$ s.
I: Ấm siêu tốc {=P} W, hiệu suất {=H}%, đun sôi {=m} lít nước từ {=t0} °C (c = 4200 J/(kg·K)).
S: Nhiệt lượng nước thu vào là {#m*4200*(100-t0)} J.
S: Công suất có ích của ấm là {#P*H/100} W.
S: Thời gian đun sôi nước là {#m*4200*(100-t0)/(P*H/100)|0} s.
S!: Nếu dùng ấm cùng công suất nhưng hiệu suất cao hơn thì thời gian đun giảm.

# 12|0|Bài 5.|TH|Nhiệt nóng chảy của nước đá
V: m=0.1..20:0.1
Q: Nhiệt nóng chảy riêng của nước đá là 3,34·10⁵ J/kg. Nhiệt lượng cần để làm nóng chảy hoàn toàn {=m} kg nước đá ở 0 °C là bao nhiêu kJ?
A: =m*334||kJ
W: m*3340; m*33.4; m*334/2
E: $Q=\lambda m=3{,}34\cdot10^5\cdot{=m}={=m*334}$ kJ.

# 12|1|Bài 10.|VD|Áp suất lốp xe khi nóng lên
V: p=[2,2.2,2.5]; t1=15..30; t2=40..70
Q: Lốp xe được bơm đến áp suất {=p} bar ở {=t1} °C. Khi chạy đường dài, nhiệt độ khí trong lốp tăng đến {=t2} °C (coi thể tích không đổi). Áp suất khí trong lốp lúc đó là bao nhiêu bar (làm tròn hàng phần trăm)?
A: =p*(t2+273)/(t1+273)|2|bar
W: p*t2/t1; p*(t1+273)/(t2+273); p*(t2+273)/(t1+273)*2
E: Quá trình đẳng tích: $\dfrac{p_1}{T_1}=\dfrac{p_2}{T_2}\Rightarrow p_2={=p}\cdot\dfrac{{=t2+273}}{{=t1+273}}\approx{=p*(t2+273)/(t1+273)|2}$ bar.
I: Lốp xe có áp suất {=p} bar ở {=t1} °C; khi chạy đường dài nhiệt độ khí trong lốp tăng đến {=t2} °C (thể tích không đổi).
S: Nhiệt độ tuyệt đối ban đầu của khí là {#t1+273} K.
S: Áp suất khí trong lốp khi nóng lên là {#p*(t2+273)/(t1+273)|2} bar.
S!: Đây là quá trình đẳng tích.
S?: Ở thể tích không đổi, áp suất khí giảm khi nhiệt độ tăng.

# 12|1|Bài 12.|VD|Phương trình trạng thái khí lí tưởng
V: V=[1,2,5,10]; t=5..40; p=[1,1.5,2]
Q: Một bình chứa {=V} lít khí ở {=t} °C, áp suất {=p}·10⁵ Pa. Số mol khí trong bình là bao nhiêu (R = 8,31 J/(mol·K), làm tròn hàng phần trăm)?
A: =p*1e5*V*1e-3/(8.31*(t+273))|2|mol
W: p*1e5*V*1e-3/(8.31*t); p*V/(8.31*(t+273)); p*1e5*V*1e-3/(8.31*(t+273))*2
E: $n=\dfrac{pV}{RT}=\dfrac{{=p}\cdot10^5\cdot{=V}\cdot10^{-3}}{8{,}31\cdot{=t+273}}\approx{=p*1e5*V*1e-3/(8.31*(t+273))|2}$ mol.
Q: Một bình chứa {=V} lít khí ở {=t} °C, áp suất {=p}·10⁵ Pa (R = 8,31 J/(mol·K), $N_A=6{,}02\cdot10^{23}$). Số phân tử khí trong bình khoảng bao nhiêu (làm tròn hàng phần trăm)?
A: =p*1e5*V*1e-3/(8.31*(t+273))*6.02|2| ×10²³ phân tử
W: p*1e5*V*1e-3/(8.31*(t+273)); p*1e5*V/(8.31*(t+273))*6.02; p*V/(8.31*t)*6.02
E: $N=nN_A=\dfrac{pV}{RT}N_A\approx{=p*1e5*V*1e-3/(8.31*(t+273))*6.02|2}\cdot10^{23}$.

# 12|2|Bài 15.|TH|Lực từ tác dụng lên dây dẫn
V: B=0.02..0.2:0.02; I=1..10; L=[0.1,0.2,0.5]; a=[30,45,60,90]
Q: Một đoạn dây dẫn dài {=L} m mang dòng điện {=I} A đặt trong từ trường đều B = {=B} T, hợp với đường sức từ góc {=a}°. Lực từ tác dụng lên đoạn dây là bao nhiêu niutơn (làm tròn hàng phần nghìn)?
A: =B*I*L*sin(a)|3|N
W: B*I*L*cos(a); B*I/L; B*I*L*sin(a)/2
E: $F=BIl\sin\alpha={=B}\cdot{=I}\cdot{=L}\cdot\sin{=a}^\circ\approx{=B*I*L*sin(a)|3}$ N.
I: Đoạn dây dẫn dài {=L} m mang dòng điện {=I} A đặt trong từ trường đều B = {=B} T, hợp với đường sức từ góc {=a}°.
S: Lực từ tác dụng lên đoạn dây có độ lớn {#B*I*L*sin(a)|3} N.
S: Nếu dây đặt vuông góc với đường sức từ thì lực từ có độ lớn {#B*I*L|3} N.
S!: Lực từ có phương vuông góc với đoạn dây và với vectơ cảm ứng từ.
S?: Lực từ đạt giá trị lớn nhất khi dây dẫn song song với đường sức từ.

# 12|2|Bài 18.|TH|Máy biến áp
V: U=[110,220,380]; N1=200..2400:100; N2=20..400:10
Q: Một máy biến áp lí tưởng có cuộn sơ cấp {=N1} vòng, cuộn thứ cấp {=N2} vòng, đặt vào cuộn sơ cấp điện áp xoay chiều {=U} V. Điện áp hiệu dụng giữa hai đầu cuộn thứ cấp là bao nhiêu vôn (làm tròn hàng phần mười)?
A: =U*N2/N1|1|V
W: U*N1/N2; U*N2/N1/2; U-N2/10
E: $\dfrac{U_2}{U_1}=\dfrac{N_2}{N_1}\Rightarrow U_2={=U}\cdot\dfrac{{=N2}}{{=N1}}={=U*N2/N1|1}$ V.
I: Máy biến áp lí tưởng có cuộn sơ cấp {=N1} vòng, cuộn thứ cấp {=N2} vòng, điện áp sơ cấp {=U} V.
S: Điện áp hiệu dụng ở cuộn thứ cấp là {#U*N2/N1|1} V.
S!: Đây là máy {=N2<N1?'hạ':'tăng'} áp.
S: Tỉ số $\dfrac{N_1}{N_2}$ bằng {#N1/N2|2}.
S!: Máy biến áp hoạt động dựa trên hiện tượng cảm ứng điện từ.

# 12|3|Bài 23.|TH|Chu kì bán rã trong y học và môi trường
V: x=[iodine-131 (dùng trong y học)/8/ngày||cobalt-60 (xạ trị)/5.27/năm||caesium-137 (sau sự cố Fukushima)/30/năm||radon-222/3.8/ngày||carbon-14 (định tuổi cổ vật)/5730/năm||phosphorus-32 (nghiên cứu sinh học)/14.3/ngày||technetium-99m (chẩn đoán hình ảnh)/6/giờ]; k=1..7
Q: Chất phóng xạ {=x0} có chu kì bán rã {=x1} {=x2}. Sau {=k*x1} {=x2}, khối lượng chất đó còn lại bao nhiêu phần trăm so với ban đầu?
A: =100/2**k||%
W: 100-100/2**k; 100/k; 100/2**(k+1)
E: $m=m_0\cdot2^{-t/T}=m_0\cdot2^{-{=k}}$ nên còn lại {=100/2**k}%.
Q: Chất phóng xạ {=x0} có chu kì bán rã {=x1} {=x2}. Sau {=k*x1} {=x2}, phần trăm khối lượng chất đó đã bị phân rã là
A: =100-100/2**k||%
W: 100/2**k; 100*k/(k+1); 100-100/2**(k+1)
E: Còn lại $\dfrac{1}{2^{ {=k}}}$, đã phân rã $1-\dfrac{1}{2^{ {=k}}}$ tức {=100-100/2**k}%.

# 12|3|Bài 22.|TH|Hệ thức Einstein|mc
V: m=1..50
Q: Theo hệ thức Einstein $E=mc^2$ (c = 3·10⁸ m/s), năng lượng tương ứng với khối lượng {=m} g là
A: =m*9|| ×10¹³ J
W: m*9/1000; m*3; m*90
E: $E=mc^2={=m}\cdot10^{-3}\cdot(3\cdot10^8)^2={=m*9}\cdot10^{13}$ J.

# 10|0|Bài 3.|TH|Sai số phép đo
V: a=200..260; b=200..260; c=200..260; d=200..260
?: max(a,b,c,d)-min(a,b,c,d)<=20
Q: Đo thời gian rơi của một viên bi 4 lần được: 0,{=a} s; 0,{=b} s; 0,{=c} s; 0,{=d} s. Giá trị trung bình của thời gian rơi là bao nhiêu giây (làm tròn hàng phần nghìn)?
A: =(a+b+c+d)/4000|3|s
W: (a+b+c+d)/3000; (max(a,b,c,d)+min(a,b,c,d))/2000; (a+d)/2000
E: $\bar t=\dfrac{ {=a/1000}+{=b/1000}+{=c/1000}+{=d/1000}}{4}\approx{=(a+b+c+d)/4000|3}$ s.
I: Đo thời gian rơi của viên bi 4 lần: 0,{=a} s; 0,{=b} s; 0,{=c} s; 0,{=d} s.
S: Giá trị trung bình của phép đo là {#(a+b+c+d)/4000|3} s.
S: Sai số tuyệt đối trung bình là {#(abs(a-(a+b+c+d)/4)+abs(b-(a+b+c+d)/4)+abs(c-(a+b+c+d)/4)+abs(d-(a+b+c+d)/4))/4000|3} s.
S!: Đo nhiều lần và lấy trung bình giúp giảm sai số ngẫu nhiên.
S?: Sai số hệ thống được loại bỏ hoàn toàn bằng cách đo nhiều lần.

# 10|1|Bài 10.|TH|Thí nghiệm rơi tự do của Galileo
V: h=[tháp nghiêng Pi-sa (I-ta-li-a)/56||toà nhà 20 tầng/60||cầu cảng/12||vách núi/80||giếng sâu/20]; g=[9.8,10]
Q: Thả một viên bi rơi tự do từ độ cao {=h1} m ({=h0}), lấy g = {=g} m/s², bỏ qua sức cản. Thời gian rơi của viên bi là bao nhiêu giây (làm tròn hàng phần mười)?
A: =sqrt(2*h1/g)|1|s
W: sqrt(h1/g); 2*h1/g; sqrt(2*h1*g)
E: $t=\sqrt{\dfrac{2h}{g}}\approx{=sqrt(2*h1/g)|1}$ s.
Q: Thả một viên bi rơi tự do từ độ cao {=h1} m ({=h0}), lấy g = {=g} m/s². Tốc độ viên bi khi chạm đất là bao nhiêu m/s (làm tròn hàng phần mười)?
A: =sqrt(2*g*h1)|1|m/s
W: g*h1; sqrt(g*h1); 2*g*h1/10
E: $v=\sqrt{2gh}\approx{=sqrt(2*g*h1)|1}$ m/s.
I: Thả viên bi rơi tự do từ độ cao {=h1} m (g = {=g} m/s²).
S: Thời gian rơi là {#sqrt(2*h1/g)|1} s.
S: Tốc độ chạm đất là {#sqrt(2*g*h1)|1} m/s.
S!: Bỏ qua sức cản, mọi vật rơi tự do với cùng gia tốc.
S?: Vật nặng hơn rơi nhanh hơn vật nhẹ khi bỏ qua sức cản không khí.

# 10|2|Bài 18.|VD|Kéo thùng hàng có ma sát
V: m=10..80:5; mu=0.1..0.5:0.05; F=50..400:10
?: F>mu*m*10
Q: Một công nhân kéo thùng hàng {=m} kg trượt trên sàn ngang bằng lực {=F} N theo phương ngang, hệ số ma sát trượt {=mu} (g = 10 m/s²). Độ lớn lực ma sát trượt là bao nhiêu niutơn?
A: =mu*m*10||N
W: mu*m; F-mu*m*10; mu*F
E: $F_{ms}=\mu mg={=mu}\cdot{=m}\cdot10={=mu*m*10}$ N.
Q: Một công nhân kéo thùng hàng {=m} kg trên sàn ngang bằng lực {=F} N theo phương ngang, hệ số ma sát trượt {=mu} (g = 10 m/s²). Gia tốc của thùng là bao nhiêu m/s² (làm tròn hàng phần trăm)?
A: =(F-mu*m*10)/m|2|m/s²
W: F/m; (F+mu*m*10)/m; (F-mu*m)/m
E: $a=\dfrac{F-\mu mg}{m}\approx{=(F-mu*m*10)/m|2}$ m/s².
I: Kéo thùng hàng {=m} kg trên sàn ngang bằng lực {=F} N (phương ngang), hệ số ma sát trượt {=mu}, g = 10 m/s².
S: Lực ma sát trượt có độ lớn {#mu*m*10} N.
S: Gia tốc của thùng là {#(F-mu*m*10)/m|2} m/s².
S: Sau 2 s kể từ lúc đứng yên, thùng đạt tốc độ {#2*(F-mu*m*10)/m|2} m/s.
S!: Lực ma sát trượt ngược chiều chuyển động của thùng.

# 10|3|Bài 26.|VD|Tàu lượn siêu tốc – bảo toàn cơ năng
V: h=10..80:5; h2=0..40:5; m=200..800:50
?: h2<h
Q: Một toa tàu lượn khối lượng {=m} kg bắt đầu chuyển động không vận tốc đầu từ đỉnh cao {=h} m. Bỏ qua ma sát, lấy g = 10 m/s². Tốc độ của toa khi xuống tới độ cao {=h2} m là bao nhiêu m/s (làm tròn hàng phần mười)?
A: =sqrt(20*(h-h2))|1|m/s
W: sqrt(20*h); sqrt(10*(h-h2)); 20*(h-h2)/10
E: $mgh=mgh_2+\dfrac12mv^2\Rightarrow v=\sqrt{2g(h-h_2)}\approx{=sqrt(20*(h-h2))|1}$ m/s.
I: Toa tàu lượn {=m} kg xuất phát không vận tốc đầu từ độ cao {=h} m, bỏ qua ma sát (g = 10 m/s², mốc thế năng ở mặt đất).
S: Cơ năng của toa là {#m*10*h} J.
S: Tại độ cao {=h2} m, động năng của toa là {#m*10*(h-h2)} J.
S: Tốc độ của toa tại mặt đất là {#sqrt(20*h)|1} m/s.
S!: Cơ năng của toa được bảo toàn trong quá trình chuyển động.

# 11|0|Bài 5.|VD|Năng lượng dao động của con lắc lò xo
V: k=20..200:10; A=2..12; m=[0.1,0.2,0.25,0.4,0.5,1]
Q: Một con lắc lò xo có độ cứng {=k} N/m dao động điều hoà với biên độ {=A} cm. Cơ năng của con lắc là bao nhiêu jun (làm tròn hàng phần nghìn)?
A: =0.5*k*(A/100)**2|3|J
W: k*(A/100)**2; 0.5*k*A*A; 0.5*k*(A/100)
E: $W=\dfrac12kA^2=\dfrac12\cdot{=k}\cdot{=A/100}^2\approx{=0.5*k*(A/100)**2|3}$ J.
Q: Con lắc lò xo có độ cứng {=k} N/m, vật nặng {=m} kg dao động với biên độ {=A} cm. Tốc độ cực đại của vật là bao nhiêu m/s (làm tròn hàng phần trăm)?
A: =A/100*sqrt(k/m)|2|m/s
W: A*sqrt(k/m); A/100*sqrt(m/k); A/100*k/m
E: $v_{\max}=\omega A=A\sqrt{\dfrac km}\approx{=A/100*sqrt(k/m)|2}$ m/s.
I: Con lắc lò xo có độ cứng {=k} N/m, vật nặng {=m} kg, dao động điều hoà với biên độ {=A} cm.
S: Tần số góc của dao động là {#sqrt(k/m)|2} rad/s.
S: Cơ năng của con lắc là {#0.5*k*(A/100)**2|3} J.
S: Chu kì dao động là {#2*PI*sqrt(m/k)|2} s.
S!: Cơ năng của con lắc lò xo tỉ lệ với bình phương biên độ.

# 12|2|Bài 17.|VD|Suất điện động cảm ứng
V: N=50..500:50; S=[20,50,100,200]; B1=0..0.2:0.05; B2=0.3..1:0.1; t=[0.05,0.1,0.2,0.5]
Q: Một khung dây phẳng có {=N} vòng, diện tích mỗi vòng {=S} cm², đặt vuông góc với đường sức từ. Cảm ứng từ tăng đều từ {=B1} T đến {=B2} T trong {=t} s. Độ lớn suất điện động cảm ứng trong khung là bao nhiêu vôn (làm tròn hàng phần trăm)?
A: =N*S*1e-4*(B2-B1)/t|2|V
W: S*1e-4*(B2-B1)/t; N*S*(B2-B1)/t; N*S*1e-4*B2/t
E: $|e|=N\dfrac{\Delta\Phi}{\Delta t}={=N}\cdot\dfrac{ {=S}\cdot10^{-4}\cdot{=r(B2-B1,2)}}{ {=t}}\approx{=N*S*1e-4*(B2-B1)/t|2}$ V.

# 12|3|Bài 22.|VD|Năng lượng liên kết riêng
V: x=[helium-4/4/28.3||carbon-12/12/92.2||oxygen-16/16/127.6||iron-56/56/492.3||uranium-235/235/1784]
Q: Hạt nhân {=x0} có năng lượng liên kết khoảng {=x2} MeV. Năng lượng liên kết riêng của hạt nhân này là bao nhiêu MeV/nucleon (làm tròn hàng phần trăm)?
A: =x2/x1|2|MeV/nucleon
W: x2*x1/100; x1/x2; x2/(x1*2)
E: $\varepsilon=\dfrac{W_{lk}}{A}=\dfrac{ {=x2}}{ {=x1}}\approx{=x2/x1|2}$ MeV/nucleon.

# 10|2|Bài 30.|VD|Công suất và hiệu suất của thang máy chở hàng
V: m=[300,400,500,600,800,1000]; h=[10,15,20,24,30,36,45]; t=[20,25,30,40,50,60]; hs=[60,70,75,80,85,90]
Q: Một thang máy chở hàng đưa khối hàng {=m} kg lên đều độ cao {=h} m trong {=t} s (lấy $g=10$ m/s²). Công suất có ích của động cơ là bao nhiêu kW (làm tròn hàng phần trăm)?
A: =m*10*h/t/1000|2|kW
W: m*h/t/1000; m*10*h/1000; m*10*h/t/100
E: $P_{ci}=\dfrac{mgh}{t}=\dfrac{ {=m}\cdot10\cdot{=h}}{ {=t}}\approx{=m*10*h/t|0}$ W $\approx{=m*10*h/t/1000|2}$ kW.
Q: Một thang máy đưa khối hàng {=m} kg lên đều độ cao {=h} m trong {=t} s (lấy $g=10$ m/s²). Hiệu suất của động cơ là {=hs}%. Công suất toàn phần của động cơ là bao nhiêu kW (làm tròn hàng phần trăm)?
A: =m*10*h/t/1000/(hs/100)|2|kW
W: m*10*h/t/1000*hs/100; m*10*h/t/1000; m*10*h/t/1000+hs/100
E: $P_{tp}=\dfrac{P_{ci}}{H}=\dfrac{ {=m*10*h/t/1000|3}}{ {=hs/100}}\approx{=m*10*h/t/1000/(hs/100)|2}$ kW.
I: Thang máy đưa khối hàng {=m} kg lên đều độ cao {=h} m trong {=t} s ($g=10$ m/s²).
S: Công có ích của động cơ là {#m*10*h/1000} kJ.
S: Công suất có ích của động cơ khoảng {#m*10*h/t/1000|2} kW.
S!: Hiệu suất của động cơ luôn nhỏ hơn 100%.
S?: Thời gian nâng càng lâu thì công có ích càng lớn.

# 11|0|Bài 30.|VD|Con lắc lò xo – chu kì và tần số
V: m=[100,200,250,400,500,800,1000]; k=[10,20,25,40,50,80,100]
Q: Một con lắc lò xo gồm vật nặng khối lượng {=m} g gắn vào lò xo có độ cứng {=k} N/m. Chu kì dao động của con lắc là bao nhiêu giây (làm tròn hàng phần trăm)?
A: =2*PI*sqrt(m/1000/k)|2|s
W: PI*sqrt(m/1000/k); 2*PI*sqrt(m/k); 2*PI*sqrt(k/(m/1000))
E: $T=2\pi\sqrt{\dfrac mk}=2\pi\sqrt{\dfrac{ {=m/1000}}{ {=k}}}\approx{=2*PI*sqrt(m/1000/k)|2}$ s.
Q: Một con lắc lò xo gồm vật nặng khối lượng {=m} g gắn vào lò xo có độ cứng {=k} N/m. Tần số góc của con lắc là bao nhiêu rad/s (làm tròn hàng phần trăm)?
A: =sqrt(k/(m/1000))|2|rad/s
W: sqrt(m/1000/k); sqrt(k/m); 2*PI*sqrt(k/(m/1000))
E: $\omega=\sqrt{\dfrac km}=\sqrt{\dfrac{ {=k}}{ {=m/1000}}}\approx{=sqrt(k/(m/1000))|2}$ rad/s.
I: Con lắc lò xo gồm vật nặng {=m} g và lò xo có độ cứng {=k} N/m.
S: Tần số góc của con lắc khoảng {#sqrt(k/(m/1000))|2} rad/s.
S: Chu kì dao động của con lắc khoảng {#2*PI*sqrt(m/1000/k)|2} s.
S!: Chu kì của con lắc lò xo không phụ thuộc vào biên độ dao động.
S?: Tăng khối lượng vật nặng thì chu kì dao động của con lắc giảm.

# 12|0|Bài 30.|VD|Nhiệt lượng làm nóng chảy nước đá
V: m=[0.2,0.5,1,1.5,2,3]; t=[20,25,30,40,50]
Q: Cần cung cấp bao nhiêu kJ nhiệt lượng để {=m} kg nước đá ở 0°C nóng chảy hoàn toàn rồi nóng lên đến {=t}°C? Biết nhiệt nóng chảy riêng của nước đá là $3{,}34\cdot10^5$ J/kg, nhiệt dung riêng của nước là 4 200 J/(kg·K).
A: =(m*334000+m*4200*t)/1000|1|kJ
W: m*334000/1000; m*4200*t/1000; (m*334000-m*4200*t)/1000
E: $Q=m\lambda+mc\Delta t={=m}\cdot3{,}34\cdot10^5+{=m}\cdot4200\cdot{=t}={=(m*334000+m*4200*t)/1000|1}$ kJ.
I: Làm {=m} kg nước đá ở 0°C nóng chảy hoàn toàn rồi nóng lên đến {=t}°C ($\lambda=3{,}34\cdot10^5$ J/kg; $c=4200$ J/(kg·K)).
S: Nhiệt lượng để nước đá nóng chảy hoàn toàn là {#m*334|1} kJ.
S: Nhiệt lượng để nước nóng từ 0°C lên {=t}°C là {#m*4.2*t|1} kJ.
S!: Trong quá trình nóng chảy, nhiệt độ của nước đá không đổi.
S?: Trong quá trình nóng chảy, nước đá toả nhiệt ra môi trường.

# 12|3|Bài 31.|VD|Định luật phóng xạ – khối lượng còn lại
V: tb=[2,3,4,5,6,8,10,12]; k=2..5; mo=[16,32,64,80,96,128,160,200]; u=[giờ||ngày]
Q: Một mẫu chất phóng xạ có khối lượng ban đầu {=mo} g, chu kì bán rã {=tb} {=u}. Sau {=k*tb} {=u}, khối lượng chất phóng xạ còn lại là bao nhiêu gam?
A: =mo/2**k||g
W: mo/2**(k+1); mo/2**(k-1); mo-mo/2**k
E: $t={=k*tb}$ {=u} $={=k}T$ nên $m=\dfrac{m_0}{2^{ {=k}}}=\dfrac{ {=mo}}{ {=2**k}}={=mo/2**k}$ g.
I: Một mẫu chất phóng xạ có khối lượng ban đầu {=mo} g, chu kì bán rã {=tb} {=u}.
S: Sau {=tb} {=u} đầu tiên, khối lượng chất phóng xạ còn lại là {#mo/2} g.
S: Sau {=k*tb} {=u}, khối lượng chất đã bị phân rã là {#mo-mo/2**k} g.
S!: Chu kì bán rã không phụ thuộc vào khối lượng ban đầu của mẫu chất phóng xạ.
S?: Tăng nhiệt độ của mẫu làm giảm chu kì bán rã của chất phóng xạ.

# 11|3|Bài 31.|VD|Mạch điện hai điện trở mắc song song
V: r1=[4,6,10,12,15,20,30,40,60]; r2=[5,6,12,15,20,30,60]; u=[6,9,12,24,36]
?: r1!=r2
Q: Hai điện trở $R_1={=r1}\ \Omega$ và $R_2={=r2}\ \Omega$ mắc song song vào hiệu điện thế {=u} V. Cường độ dòng điện trong mạch chính là bao nhiêu ampe (làm tròn hàng phần trăm)?
A: =u/r1+u/r2|2|A
W: u/(r1+r2); u/r1; u*(r1+r2)/100
E: $I=I_1+I_2=\dfrac{ {=u}}{ {=r1}}+\dfrac{ {=u}}{ {=r2}}\approx{=u/r1+u/r2|2}$ A.
I: Hai điện trở $R_1={=r1}\ \Omega$, $R_2={=r2}\ \Omega$ mắc song song vào hiệu điện thế {=u} V.
S: Điện trở tương đương của mạch khoảng {#r1*r2/(r1+r2)|2} Ω.
S: Cường độ dòng điện qua $R_1$ là {#u/r1|2} A.
S!: Hiệu điện thế giữa hai đầu mỗi điện trở bằng nhau.
S?: Điện trở tương đương của đoạn mạch song song lớn hơn mỗi điện trở thành phần.

# 12|1|Bài 32.|VD|Định luật Boyle – nén khí đẳng nhiệt
V: p1=[1,1.5,2,2.5,3]; v1=[2,3,4,5,6,8,10,12]; v2=[0.5,1,1.5,2,2.5,3]
?: v2<v1
Q: Một lượng khí lí tưởng có áp suất {=p1} atm, thể tích {=v1} L được nén đẳng nhiệt đến thể tích {=v2} L. Áp suất của khí sau khi nén là bao nhiêu atm (làm tròn hàng phần trăm)?
A: =p1*v1/v2|2|atm
W: p1*v2/v1; p1*(v1-v2); p1+v1-v2
E: $p_1V_1=p_2V_2\Rightarrow p_2=\dfrac{ {=p1}\cdot{=v1}}{ {=v2}}\approx{=p1*v1/v2|2}$ atm.
I: Lượng khí lí tưởng ({=p1} atm; {=v1} L) được nén đẳng nhiệt đến {=v2} L.
S: Tích $pV$ của lượng khí là {#p1*v1} atm·L.
S: Áp suất của khí sau khi nén khoảng {#p1*v1/v2|2} atm.
S!: Trong quá trình đẳng nhiệt, áp suất tỉ lệ nghịch với thể tích.
S?: Trong quá trình nén đẳng nhiệt, nhiệt độ của khí tăng.

# 10|0|Bài 31.|VD|Chuyển động ném ngang
V: v=[2,3,4,5,6,8,10,12,15]; h=[5,20,45,80,125,1.25,11.25,31.25]
Q: Từ độ cao {=h} m, một vật được ném theo phương ngang với vận tốc {=v} m/s (bỏ qua sức cản không khí, lấy $g=10$ m/s²). Tầm xa của vật là bao nhiêu mét?
A: =v*sqrt(2*h/10)||m
W: v*2*h/10; sqrt(2*h/10); v*sqrt(h/10)
E: $t=\sqrt{\dfrac{2h}{g}}={=sqrt(2*h/10)}$ s; $L=v_0t={=v}\cdot{=sqrt(2*h/10)}={=v*sqrt(2*h/10)}$ m.
I: Vật được ném ngang từ độ cao {=h} m với vận tốc {=v} m/s ($g=10$ m/s², bỏ qua sức cản).
S: Thời gian rơi của vật là {#sqrt(2*h/10)} s.
S: Tầm xa của vật là {#v*sqrt(2*h/10)} m.
S!: Thời gian rơi không phụ thuộc vào vận tốc ném ngang.
S?: Quỹ đạo của vật ném ngang là một đường thẳng.

# 11|2|Bài 32.|VD|Định luật Coulomb
V: q1=[1,2,3,4,5,6,8]; q2=[1,2,3,4,5,6]; rr=[3,5,6,10,15,20,30]
Q: Hai điện tích điểm $q_1={=q1}\ \mu\mathrm C$ và $q_2={=q2}\ \mu\mathrm C$ đặt cách nhau {=rr} cm trong chân không ($k=9\cdot10^9$ N·m²/C²). Độ lớn lực tương tác giữa chúng là bao nhiêu niutơn (làm tròn hàng phần trăm)?
A: =9e9*q1*1e-6*q2*1e-6/(rr/100)**2|2|N
W: 9e9*q1*1e-6*q2*1e-6/(rr/100); 9e9*q1*1e-6*q2*1e-6/(rr/100)**2*2; 9e9*q1*1e-6*q2*1e-6/rr**2
E: $F=k\dfrac{|q_1q_2|}{r^2}=9\cdot10^9\cdot\dfrac{ {=q1}\cdot10^{-6}\cdot{=q2}\cdot10^{-6}}{({=rr/100})^2}\approx{=9e9*q1*1e-6*q2*1e-6/(rr/100)**2|2}$ N.
I: Hai điện tích điểm $q_1={=q1}\ \mu\mathrm C$, $q_2={=q2}\ \mu\mathrm C$ cách nhau {=rr} cm trong chân không.
S: Lực tương tác giữa hai điện tích có độ lớn khoảng {#9e9*q1*1e-6*q2*1e-6/(rr/100)**2|2} N.
S!: Hai điện tích cùng dấu thì đẩy nhau.
S: Nếu khoảng cách giảm đi một nửa thì lực tương tác có độ lớn khoảng {#4*9e9*q1*1e-6*q2*1e-6/(rr/100)**2|2} N.
S?: Lực tương tác tỉ lệ nghịch với khoảng cách giữa hai điện tích.
`,
hoa: String.raw`
# 10|0|Bài 2.|TH|Số hạt trong nguyên tử
V: e=[H/1/1||He/2/4||Be/4/9||B/5/11||F/9/19||Ne/10/20||Si/14/28||Ar/18/40||Cr/24/52||Mn/25/55||Ni/28/58||Br/35/79||Ag/47/107||Na/11/23||Mg/12/24||Al/13/27||Cl/17/35||K/19/39||Ca/20/40||Fe/26/56||Cu/29/63||Zn/30/64||S/16/32||O/8/16||C/6/12||P/15/31||N/7/14]
Q: Nguyên tử {=e0} có số hiệu nguyên tử {=e1} và số khối {=e2}. Tổng số hạt proton, neutron và electron trong nguyên tử là
A: =e1+e2
W: e2; 2*e2; 3*e1
E: Số p = số e = {=e1}, số n = {=e2-e1}; tổng = $2\cdot{=e1}+{=e2-e1}={=e1+e2}$.
I: Nguyên tử {=e0} có số hiệu nguyên tử {=e1} và số khối {=e2}.
S: Số proton trong hạt nhân là {#e1}.
S: Số neutron trong hạt nhân là {#e2-e1}.
S: Số electron của nguyên tử là {#e1}.
S: Tổng số hạt mang điện là {#2*e1}.

# 10|0|Bài 2.|VD|Nguyên tử khối trung bình
V: x=[chlorine/35/37||copper/63/65||bromine/79/81||boron/10/11||lithium/6/7||gallium/69/71||silver/107/109]; x3=5..95
Q: Giả sử nguyên tố {=x0} có hai đồng vị với số khối {=x1} (chiếm {=x3}% số nguyên tử) và {=x2}. Nguyên tử khối trung bình của {=x0} là (làm tròn hàng phần trăm)
A: =(x1*x3+x2*(100-x3))/100|2
W: (x1+x2)/2; (x2*x3+x1*(100-x3))/100; x1+0.5
E: $\bar A=\dfrac{{=x1}\cdot{=x3}+{=x2}\cdot{=100-x3}}{100}\approx{=(x1*x3+x2*(100-x3))/100|2}$.
Q: Giả sử nguyên tố {=x0} có hai đồng vị với số khối {=x1} và {=x2}, nguyên tử khối trung bình là {=r((x1*x3+x2*(100-x3))/100,2)}. Phần trăm số nguyên tử của đồng vị {=x1} là (làm tròn hàng đơn vị)
A: =(x2-r((x1*x3+x2*(100-x3))/100,2))/(x2-x1)*100|0|%
W: 100-(x2-r((x1*x3+x2*(100-x3))/100,2))/(x2-x1)*100; 50; x1/(x1+x2)*100
E: Gọi x là % đồng vị {=x1}: $ {=x1}x+{=x2}(100-x)=100\cdot{=r((x1*x3+x2*(100-x3))/100,2)}\Rightarrow x\approx{=x3}$%.
I: Nguyên tố {=x0} có hai đồng vị: {=x1} (chiếm {=x3}%) và {=x2}.
S: Phần trăm số nguyên tử của đồng vị {=x2} là {#100-x3}%.
S: Nguyên tử khối trung bình là {#(x1*x3+x2*(100-x3))/100|2}.
S!: Các đồng vị của cùng một nguyên tố có cùng số proton.
S?: Các đồng vị của cùng một nguyên tố có cùng số neutron.

# 10|1|Bài 6.|NB|Vị trí nguyên tố trong bảng tuần hoàn|mc
V: e=[Na/11/chu kì 3, nhóm IA||Mg/12/chu kì 3, nhóm IIA||Al/13/chu kì 3, nhóm IIIA||Si/14/chu kì 3, nhóm IVA||P/15/chu kì 3, nhóm VA||S/16/chu kì 3, nhóm VIA||Cl/17/chu kì 3, nhóm VIIA||K/19/chu kì 4, nhóm IA||Ca/20/chu kì 4, nhóm IIA||N/7/chu kì 2, nhóm VA||O/8/chu kì 2, nhóm VIA||F/9/chu kì 2, nhóm VIIA||Ne/10/chu kì 2, nhóm VIIIA||Li/3/chu kì 2, nhóm IA||C/6/chu kì 2, nhóm IVA]
Q: Nguyên tố {=e0} có số hiệu nguyên tử {=e1}. Vị trí của {=e0} trong bảng tuần hoàn là
A: {=e2}
W: @e.2
E: Cấu hình electron cho biết số lớp electron (chu kì) và số electron hoá trị (nhóm): {=e0} ở {=e2}.

# 10|3|Bài 15.|TH|Số oxi hoá|mc
V: x=[S trong H₂SO₄/+6||N trong HNO₃/+5||Mn trong KMnO₄/+7||Cr trong K₂Cr₂O₇/+6||Fe trong Fe₂O₃/+3||N trong NH₃/−3||S trong H₂S/−2||C trong CO₂/+4||Cl trong HClO/+1||S trong SO₂/+4||P trong H₃PO₄/+5||Cl trong KClO₃/+5]
Q: Số oxi hoá của {=x0} là
A: {=x1}
W: @x.1
E: Tổng số oxi hoá các nguyên tử trong phân tử bằng 0 (H: +1, O: −2, kim loại kiềm: +1) nên số oxi hoá của {=x0} là {=x1}.

# 10|4|Bài 17.|VD|Nhiệt lượng khi đốt nhiên liệu
V: f=[methane (khí thiên nhiên)/16/890||propane (gas bình)/44/2220||butane (gas mini)/58/2878||ethanol/46/1367||methanol/32/726]; m=20..2000:20
Q: Đốt cháy hoàn toàn 1 mol {=f0} toả ra khoảng {=f2} kJ. Nhiệt lượng toả ra khi đốt cháy hoàn toàn {=m} g {=f0} (M = {=f1} g/mol) là bao nhiêu kJ (làm tròn hàng đơn vị)?
A: =m/f1*f2|0|kJ
W: m*f2/100; f2/m*f1; m/f1*f2/2
E: $n=\dfrac{{=m}}{{=f1}}$ mol; $Q=n\cdot{=f2}\approx{=m/f1*f2|0}$ kJ.
V: Qn=1000..20000:500
Q: Đốt cháy hoàn toàn 1 mol {=f0} toả ra khoảng {=f2} kJ. Để thu được {=Qn} kJ nhiệt cần đốt bao nhiêu gam {=f0} (M = {=f1} g/mol, làm tròn hàng đơn vị)?
A: =Qn/f2*f1|0|g
W: Qn/f2; Qn*f1/1000; f2/Qn*f1
E: $n=\dfrac{ {=Qn}}{ {=f2}}$ mol, $m=n\cdot{=f1}\approx{=Qn/f2*f1|0}$ g.
I: Đốt cháy hoàn toàn {=m} g {=f0} (M = {=f1} g/mol); 1 mol toả ra khoảng {=f2} kJ.
S: Số mol {=f0} đã đốt là {#m/f1|2} mol.
S: Nhiệt lượng toả ra là {#m/f1*f2|0} kJ.
S!: Phản ứng đốt cháy nhiên liệu là phản ứng toả nhiệt ($\Delta_rH<0$).
S?: Biến thiên enthalpy của phản ứng đốt cháy có giá trị dương.

# 10|5|Bài 19.|TH|Tốc độ trung bình của phản ứng
V: c0=[0.5,1,1.2,2]; k=0.2..0.8:0.1; t=[10,20,30,40,50,60]; c1=r(c0*k,3)
Q: Trong phản ứng phân huỷ H₂O₂, nồng độ H₂O₂ giảm từ {=c0} M xuống {=c1} M sau {=t} giây. Tốc độ trung bình của phản ứng (theo H₂O₂) trong khoảng thời gian đó là bao nhiêu M/s (làm tròn hàng phần mười nghìn)?
A: =(c0-c1)/t|4|M/s
W: c1/t; c0/t; (c0-c1)/t*2
E: $\bar v=\dfrac{{=c0}-{=c1}}{{=t}}\approx{=(c0-c1)/t|4}$ M/s.
I: Nồng độ H₂O₂ giảm từ {=c0} M xuống {=c1} M sau {=t} giây.
S: Nồng độ H₂O₂ đã giảm {#c0-c1|3} M.
S: Tốc độ trung bình của phản ứng là {#(c0-c1)/t|4} M/s.
S!: Dùng chất xúc tác MnO₂ làm tăng tốc độ phân huỷ H₂O₂.
S?: Giảm nhiệt độ làm tăng tốc độ phản ứng.

# 10|5|Bài 19.|TH|Hệ số nhiệt độ Van't Hoff
V: g=[2,2.5,3,3.5,4]; d=[10,20,30,40,50]; T1=20..40:5; tt=[10,20,30,40,60,80]
Q: Hệ số nhiệt độ Van't Hoff của một phản ứng là {=g}. Khi tăng nhiệt độ thêm {=d} °C thì tốc độ phản ứng tăng bao nhiêu lần?
A: =g**(d/10)||lần
W: g*d/10; g*d; d/10
E: $\dfrac{v_2}{v_1}=\gamma^{\Delta t/10}={=g}^{{=d/10}}={=g**(d/10)}$.
Q: Một phản ứng có hệ số nhiệt độ Van't Hoff là {=g}. Ở {=T1} °C phản ứng kết thúc sau {=tt} phút. Ở {=T1+d} °C phản ứng kết thúc sau bao nhiêu phút (làm tròn hàng phần trăm)?
A: =tt/g**(d/10)|2|phút
W: tt*g**(d/10); tt/(g*d/10); tt-g*d/10
E: Tốc độ tăng $\gamma^{\Delta t/10}={=g**(d/10)}$ lần nên thời gian giảm: $\dfrac{ {=tt}}{ {=g**(d/10)}}\approx{=tt/g**(d/10)|2}$ phút.

# 10|6|Bài 22.|TH|Khử trùng nước bể bơi bằng chlorine
V: V=50..800:25; c=[0.5,1,1.5,2,2.5,3]; p=[Đà Lạt||Vũng Tàu||Nha Trang||Hội An||Quy Nhơn]
Q: Để khử trùng nước một bể bơi ở {=p} có thể tích {=V} m³, người ta duy trì nồng độ chlorine {=c} mg/L. Khối lượng chlorine cần có trong bể là bao nhiêu gam?
A: =V*c||g
W: V*c*1000; V*c/1000; V*c/10
E: {=V} m³ = {=V*1000} L; $m={=V*1000}\cdot{=c}$ mg = {=V*c} g.
I: Bể bơi thể tích {=V} m³ được duy trì nồng độ chlorine {=c} mg/L.
S: Thể tích nước trong bể là {#V*1000} lít.
S: Khối lượng chlorine cần có trong bể là {#V*c} g.
S!: Chlorine được dùng để khử trùng nước nhờ tính oxi hoá mạnh.
S?: Chlorine là chất khí không màu, không mùi.

# 10|6|Bài 21.|VD|Muối ăn từ nước biển
V: V=1..200; s=[30,31,32,33,34,35]; p=[Bạc Liêu (Cà Mau)||Sa Huỳnh (Quảng Ngãi)||Cà Ná (Khánh Hoà)||Hòn Khói (Khánh Hoà)]
Q: Nước biển ở {=p} có độ mặn khoảng {=s} g/L, trong đó NaCl chiếm khoảng 78% khối lượng muối. Làm bay hơi {=V} m³ nước biển thu được tối đa bao nhiêu kg NaCl (làm tròn hàng phần mười)?
A: =V*s*0.78|1|kg
W: V*s; V*s*0.78*1000; V*s/0.78
E: Khối lượng muối: $ {=V}\cdot1000\cdot{=s}$ g $={=V*s}$ kg; NaCl: $0{,}78\cdot{=V*s}\approx{=V*s*0.78|1}$ kg.
I: Nước biển ở {=p} có độ mặn khoảng {=s} g/L; NaCl chiếm khoảng 78% khối lượng muối. Làm bay hơi {=V} m³ nước biển.
S: Khối lượng muối thu được khoảng {#V*s} kg.
S: Khối lượng NaCl thu được khoảng {#V*s*0.78|1} kg.
S!: Phương pháp làm muối truyền thống dựa vào sự bay hơi nước dưới ánh nắng mặt trời.
S?: NaCl là hợp chất có liên kết cộng hoá trị không phân cực.

# 11|0|Bài 1.|VD|Hằng số cân bằng – tổng hợp ammonia
V: a=0.1..0.5:0.1; b=0.2..0.6:0.1; c=0.1..0.4:0.05
Q: Ở trạng thái cân bằng của phản ứng tổng hợp ammonia (quy trình Haber): $\mathrm{N_2+3H_2\rightleftharpoons 2NH_3}$, nồng độ các chất là [N₂] = {=a} M; [H₂] = {=b} M; [NH₃] = {=c} M. Hằng số cân bằng $K_C$ là (làm tròn hàng phần trăm)
A: =c*c/(a*b**3)|2
W: c/(a*b); c*c/(a*b); a*b**3/(c*c)
E: $K_C=\dfrac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3}=\dfrac{{=c}^2}{{=a}\cdot{=b}^3}\approx{=c*c/(a*b**3)|2}$.
I: Phản ứng $\mathrm{N_2+3H_2\rightleftharpoons 2NH_3}$ ($\Delta_rH<0$) ở trạng thái cân bằng có [N₂] = {=a} M; [H₂] = {=b} M; [NH₃] = {=c} M.
S: Hằng số cân bằng $K_C\approx{#c*c/(a*b**3)|2}$.
S!: Tăng áp suất chung của hệ làm cân bằng chuyển dịch theo chiều thuận.
S?: Tăng nhiệt độ làm cân bằng chuyển dịch theo chiều thuận.
S!: Chất xúc tác không làm chuyển dịch cân bằng.

# 11|0|Bài 2.|TH|pH của dung dịch acid mạnh
V: a=1..9; k=1..5
Q: Dung dịch HCl có nồng độ $C_M={=a}\cdot10^{-{=k}}$ M. pH của dung dịch là (làm tròn hàng phần trăm)
A: =-log10(a*10**(-k))|2
W: k+log10(a); 14-k+log10(a); k*a
E: $[\mathrm{H^+}]={=a}\cdot10^{-{=k}}$ M, $\mathrm{pH}=-\log({=a}\cdot10^{-{=k}})\approx{=-log10(a*10**(-k))|2}$.
V: dl=[10,100,1000]
Q: Dung dịch HCl có pH = {=k}. Pha loãng dung dịch {=dl} lần bằng nước cất thì pH của dung dịch thu được là
A: =min(k+log10(dl),7)||
W: k*dl; k-log10(dl); k+dl/10
E: $[\mathrm{H^+}]$ giảm {=dl} lần nên pH tăng {=log10(dl)} đơn vị: pH = {=min(k+log10(dl),7)}.
I: Dung dịch HCl có nồng độ $C_M={=a}\cdot10^{-{=k}}$ M (25 °C).
S: Nồng độ ion H⁺ là $ {=a}\cdot10^{-{=k}}$ M và pH ≈ {#-log10(a*10**(-k))|2}.
S!: Dung dịch HCl làm quỳ tím chuyển sang màu đỏ.
S: pOH của dung dịch là {#14+log10(a*10**(-k))|2}.
S?: Pha loãng dung dịch HCl bằng nước làm pH giảm.

# 11|0|Bài 2.|TH|pH của dung dịch base mạnh
V: a=[1,2,3,4,5,6,8]; k=1..5
Q: Dung dịch NaOH có nồng độ $C_M={=a}\cdot10^{-{=k}}$ M (ở 25 °C). pH của dung dịch là (làm tròn hàng phần trăm)
A: =14+log10(a*10**(-k))|2
W: -log10(a*10**(-k)); 14-k; 7+k
E: $\mathrm{pOH}=-\log({=a}\cdot10^{-{=k}})$, $\mathrm{pH}=14-\mathrm{pOH}\approx{=14+log10(a*10**(-k))|2}$.

# 11|1|Bài 6.|TH|Hàm lượng đạm trong phân bón
V: q=85..100; x=[urea (NH₂)₂CO/60/28||ammonium nitrate NH₄NO₃/80/28||ammonium sulfate (NH₄)₂SO₄/132/28||ammonium chloride NH₄Cl/53.5/14]
Q: Một bao phân {=x0} (M = {=x1} g/mol) có độ tinh khiết {=q}%. Phần trăm khối lượng nitrogen trong bao phân là (làm tròn hàng phần mười)
A: =x2/x1*q|1|%
W: x2/x1*100; x1/x2; x2/x1*q/2
E: $\%N=\dfrac{{=x2}}{{=x1}}\cdot{=q}\%\approx{=x2/x1*q|1}\%$.
V: mb=[25,40,50]
Q: Một bao phân {=x0} (M = {=x1} g/mol) nặng {=mb} kg có độ tinh khiết {=q}%. Khối lượng nitrogen trong bao phân là bao nhiêu kg (làm tròn hàng phần mười)?
A: =mb*q/100*x2/x1|1|kg
W: mb*x2/x1; mb*q/100; mb*q/100*14/x1
E: $m_N={=mb}\cdot{=q/100}\cdot\dfrac{ {=x2}}{ {=x1}}\approx{=mb*q/100*x2/x1|1}$ kg.

# 11|1|Bài 6.|VD|Bón phân urea cho ruộng lúa
V: N=[46,60,90,120]; S=1..5; p=[Đồng bằng sông Cửu Long||Đồng bằng sông Hồng||Đồng Tháp||An Giang]
Q: Một ruộng lúa ở {=p} rộng {=S} ha, mỗi ha cần bón {=N} kg nitrogen. Khối lượng phân urea (chứa 46% N) cần dùng là bao nhiêu kg (làm tròn hàng đơn vị)?
A: =N*S/0.46|0|kg
W: N*S*0.46; N/0.46; N*S
E: Khối lượng N cần: {=N*S} kg; urea $=\dfrac{{=N*S}}{0{,}46}\approx{=N*S/0.46|0}$ kg.
I: Ruộng lúa rộng {=S} ha, mỗi ha cần {=N} kg nitrogen; dùng phân urea chứa 46% N.
S: Tổng khối lượng nitrogen cần bón là {#N*S} kg.
S: Khối lượng urea cần dùng là {#N*S/0.46|0} kg.
S!: Bón quá nhiều phân đạm có thể gây ô nhiễm nguồn nước.
S?: Phân urea có công thức hoá học là NH₄NO₃.

# 11|1|Bài 8.|VD|Khí SO₂ từ nhà máy nhiệt điện
V: m=1..100; p=[0.5,0.8,1,1.2,1.5,2,2.5,3]
Q: Một nhà máy nhiệt điện đốt {=m} tấn than chứa {=p}% lưu huỳnh. Khối lượng SO₂ tối đa thải ra là bao nhiêu kg?
A: =m*1000*p/100*2||kg
W: m*1000*p/100; m*1000*p/100/2; m*p*2
E: $m_S={=m*1000*p/100}$ kg; $\mathrm{S\to SO_2}$ (32 → 64) nên $m_{SO_2}={=m*1000*p/100*2}$ kg.
Q: Một nhà máy nhiệt điện đốt {=m} tấn than chứa {=p}% lưu huỳnh. Thể tích SO₂ tối đa (đkc, 24,79 L/mol) thải ra là bao nhiêu m³ (làm tròn hàng đơn vị)?
A: =m*1e6*p/100/32*24.79/1000|0|m³
W: m*1e6*p/100/64*24.79/1000; m*1e6*p/100/32*22.4/1000*2; m*p/32*24.79
E: $n_{SO_2}=n_S=\dfrac{ {=m}\cdot10^6\cdot{=p/100}}{32}$ mol; $V\approx{=m*1e6*p/100/32*24.79/1000|0}$ m³.
I: Nhà máy đốt {=m} tấn than chứa {=p}% lưu huỳnh.
S: Khối lượng lưu huỳnh trong than là {#m*1000*p/100} kg.
S: Khối lượng SO₂ tối đa thải ra là {#m*1000*p/100*2} kg.
S!: Khí SO₂ thải vào không khí là một nguyên nhân gây mưa acid.
S?: Khí SO₂ không gây hại cho sức khoẻ con người.

# 11|3|Bài 15.|NB|Công thức hydrocarbon|mc
V: x=[methane/CH₄||ethane/C₂H₆||propane/C₃H₈||butane/C₄H₁₀||ethylene/C₂H₄||propylene/C₃H₆||acetylene/C₂H₂||benzene/C₆H₆||toluene/C₇H₈]
Q: Hydrocarbon {=x0} có công thức phân tử là
A: {=x1}
W: @x.1
E: {=x0}: {=x1}.

# 11|3|Bài 15.|VD|Lượng CO₂ khi đốt nhiên liệu
V: f=[xăng (coi là octane C₈H₁₈)/114/8||khí gas (coi là butane C₄H₁₀)/58/4||khí thiên nhiên (methane CH₄)/16/1||propane C₃H₈/44/3]; m=1..100
Q: Đốt cháy hoàn toàn {=m} kg {=f0} thải ra bao nhiêu kg CO₂ (làm tròn hàng phần mười)?
A: =m/f1*f2*44|1|kg
W: m*f2*44/100; m/f1*44; m/f1*f2*12
E: Mỗi mol nhiên liệu ({=f1} g) tạo {=f2} mol CO₂: $m_{CO_2}=\dfrac{{=m}}{{=f1}}\cdot{=f2}\cdot44\approx{=m/f1*f2*44|1}$ kg.
I: Đốt cháy hoàn toàn {=m} kg {=f0}.
S: Số kmol nhiên liệu đã đốt là {#m/f1|3} kmol.
S: Khối lượng CO₂ thải ra là {#m/f1*f2*44|1} kg.
S!: CO₂ là một khí gây hiệu ứng nhà kính.
S?: Đốt nhiên liệu hoá thạch không làm tăng lượng CO₂ trong khí quyển.

# 11|4|Bài 20.|TH|Ethanol trong xăng sinh học E5
V: V=1..200
Q: Xăng sinh học E5 chứa 5% ethanol về thể tích. Biết khối lượng riêng của ethanol là 0,789 g/mL, khối lượng ethanol có trong {=V} lít xăng E5 là bao nhiêu gam (làm tròn hàng đơn vị)?
A: =V*1000*0.05*0.789|0|g
W: V*1000*0.05; V*1000*0.5*0.789; V*0.05*0.789
E: $V_{C_2H_5OH}={=V*1000*0.05}$ mL, $m=0{,}789\cdot{=V*1000*0.05}\approx{=V*1000*0.05*0.789|0}$ g.
Q: Xăng sinh học E5 chứa 5% ethanol về thể tích. Thể tích ethanol có trong {=V} lít xăng E5 là bao nhiêu mL?
A: =V*50||mL
W: V*5; V*500; V*0.05
E: $V={=V}\cdot1000\cdot0{,}05={=V*50}$ mL.
I: Một ô tô đổ {=V} lít xăng sinh học E5 (5% ethanol về thể tích; khối lượng riêng ethanol 0,789 g/mL).
S: Thể tích ethanol trong lượng xăng trên là {#V*50} mL.
S: Khối lượng ethanol trong lượng xăng trên khoảng {#V*50*0.789|0} g.
S!: Ethanol là nhiên liệu có thể sản xuất từ nguồn nguyên liệu tái tạo như sắn, ngô, mía.
S?: Ethanol có công thức phân tử CH₃OH.

# 11|5|Bài 24.|VD|Chuẩn độ giấm ăn
V: V=[10,20,25]; c=[0.1,0.2,0.5]; Vb=5..30
Q: Chuẩn độ {=V} mL giấm ăn bằng dung dịch NaOH {=c} M thì hết {=Vb} mL. Nồng độ mol của acetic acid trong giấm là bao nhiêu M (làm tròn hàng phần trăm)?
A: =c*Vb/V|2|M
W: c*V/Vb; c*Vb/1000; c*Vb/V/2
E: $n_{NaOH}=n_{CH_3COOH}$ nên $C=\dfrac{{=c}\cdot{=Vb}}{{=V}}\approx{=c*Vb/V|2}$ M.
I: Chuẩn độ {=V} mL giấm ăn bằng dung dịch NaOH {=c} M thì hết {=Vb} mL.
S: Số mol NaOH đã dùng là {#c*Vb/1000} mol.
S: Số mol acetic acid trong mẫu là {#c*Vb/1000} mol.
S: Nồng độ acetic acid trong giấm là {#c*Vb/V|2} M.
S!: Phản ứng giữa CH₃COOH và NaOH là phản ứng trung hoà.

# 12|0|Bài 2.|VD|Xà phòng hoá chất béo
V: m=[8.9,17.8,26.7,35.6,44.5,89,178,267,445]; H=75..100
Q: Xà phòng hoá hoàn toàn {=m} kg tristearin bằng NaOH với hiệu suất {=H}%. Khối lượng sodium stearate (thành phần chính của xà phòng) thu được là bao nhiêu kg (làm tròn hàng phần mười)?
A: =m/890*3*306*H/100|1|kg
W: m/890*306*H/100; m/890*3*306; m/890*92*H/100
E: $(\mathrm{C_{17}H_{35}COO})_3\mathrm{C_3H_5}$ (890) → $3\,\mathrm{C_{17}H_{35}COONa}$ (3·306): $m={=m}\cdot\dfrac{918}{890}\cdot{=H/100}\approx{=m/890*3*306*H/100|1}$ kg.
Q: Xà phòng hoá hoàn toàn {=m} kg tristearin bằng NaOH với hiệu suất {=H}%. Khối lượng glycerol thu được là bao nhiêu kg (làm tròn hàng phần trăm)?
A: =m/890*92*H/100|2|kg
W: m/890*3*92*H/100; m/890*92; m*92/890*3
E: $n_{glycerol}=n_{chất béo}$: $m={=m}\cdot\dfrac{92}{890}\cdot{=H/100}\approx{=m/890*92*H/100|2}$ kg.
I: Xà phòng hoá hoàn toàn {=m} kg tristearin $(\mathrm{C_{17}H_{35}COO})_3\mathrm{C_3H_5}$ (M = 890) bằng NaOH, hiệu suất {=H}%.
S: Số kmol tristearin là {#m/890|2} kmol.
S: Khối lượng sodium stearate thu được là {#m/890*3*306*H/100|1} kg.
S!: Phản ứng xà phòng hoá là phản ứng một chiều.
S?: Sản phẩm của phản ứng xà phòng hoá gồm muối và ethanol.

# 12|1|Bài 5.|VD|Lên men glucose
V: m=90..1800:90; H=50..95:5
Q: Lên men {=m} g glucose với hiệu suất {=H}% thì thu được bao nhiêu gam ethanol (làm tròn hàng phần mười)?
A: =m/180*2*46*H/100|1|g
W: m/180*46*H/100; m/180*2*46; m/180*2*44*H/100
E: $\mathrm{C_6H_{12}O_6\to 2C_2H_5OH+2CO_2}$: $m=\dfrac{{=m}}{180}\cdot2\cdot46\cdot{=H/100}\approx{=m/180*2*46*H/100|1}$ g.
I: Lên men {=m} g glucose với hiệu suất {=H}%.
S: Số mol glucose tham gia lên men là {#m/180*H/100} mol.
S: Khối lượng ethanol thu được là {#m/180*2*46*H/100|1} g.
S: Thể tích CO₂ (đkc, 24,79 L/mol) thu được là {#m/180*2*H/100*24.79|2} L.
S?: Phản ứng lên men glucose tạo ra methanol.

# 12|3|Bài 12.|TH|Hệ số polymer hoá
V: p=[PE/28||PVC/62.5||PS/104||PP/42||PMMA/100]; M=20000..300000:5000
Q: Một loại polymer {=p0} có phân tử khối trung bình {=M}. Hệ số polymer hoá (số mắt xích) trung bình là (làm tròn hàng đơn vị)
A: =M/p1|0
W: M/p1/2; M/14; M*p1/1000
E: $n=\dfrac{M}{M_{\text{mắt xích}}}=\dfrac{{=M}}{{=p1}}\approx{=M/p1|0}$.
I: Một mẫu polymer {=p0} có phân tử khối trung bình {=M}; phân tử khối mỗi mắt xích là {=p1}.
S: Hệ số polymer hoá trung bình là {#M/p1|0}.
S!: Polymer có phân tử khối rất lớn, gồm nhiều mắt xích liên kết với nhau.
S?: Các mẫu polymer luôn có phân tử khối xác định, không thay đổi.
S!: Rác thải nhựa khó phân huỷ cần được phân loại và tái chế.

# 12|4|Bài 16.|VD|Mạ điện (định luật Faraday)
V: I=0.5..10:0.5; t=[5,10,15,20,30,45,60]; m=[Cu/64/2||Ag/108/1||Ni/59/2||Zn/65/2]
Q: Mạ điện bằng kim loại {=m0} với dòng điện {=I} A trong {=t} phút (hiệu suất 100%, F = 96500 C/mol). Khối lượng {=m0} bám vào vật là bao nhiêu gam (làm tròn hàng phần trăm)?
A: =m1*I*t*60/(m2*96500)|2|g
W: m1*I*t/(m2*96500); m1*I*t*60/96500*2; m1*I*t*60/(m2*965)
E: $m=\dfrac{AIt}{nF}=\dfrac{{=m1}\cdot{=I}\cdot{=t*60}}{{=m2}\cdot96500}\approx{=m1*I*t*60/(m2*96500)|2}$ g.
I: Mạ {=m0} bằng dòng điện {=I} A trong {=t} phút (F = 96500 C/mol).
S: Điện lượng qua bình điện phân là {#I*t*60} C.
S: Số mol electron trao đổi là {#I*t*60/96500|4} mol.
S: Khối lượng {=m0} bám vào vật là {#m1*I*t*60/(m2*96500)|2} g.
S!: Vật cần mạ được nối với cực âm (cathode) của nguồn điện.
V: mm=[0.5,1,2,3,5]
Q: Mạ {=m0} lên một vật bằng dòng điện {=I} A (hiệu suất 100%, F = 96500 C/mol). Để lượng {=m0} bám vào vật là {=mm} g thì thời gian điện phân là bao nhiêu phút (làm tròn hàng đơn vị)?
A: =mm*m2*96500/(m1*I)/60|0|phút
W: mm*m2*96500/(m1*I); mm*96500/(m1*I)/60; mm*m2*96500/(m1*I)/3600
E: $t=\dfrac{mnF}{AI}=\dfrac{ {=mm}\cdot{=m2}\cdot96500}{ {=m1}\cdot{=I}}$ s $\approx{=mm*m2*96500/(m1*I)/60|0}$ phút.

# 12|4|Bài 15.|TH|Sức điện động chuẩn của pin
V: p=[Pb – Cu/-0.13/0.34||Fe – Ag/-0.44/0.80||Mg – Zn/-2.37/-0.76||Al – Fe/-1.66/-0.44||Zn – Cu/-0.76/0.34||Fe – Cu/-0.44/0.34||Zn – Ag/-0.76/0.80||Mg – Cu/-2.37/0.34||Al – Cu/-1.66/0.34||Ni – Ag/-0.26/0.80||Zn – Fe/-0.76/-0.44]
Q: Thế điện cực chuẩn của hai cặp oxi hoá – khử trong pin {=p0} lần lượt là {=p1} V và {=p2} V. Sức điện động chuẩn của pin là bao nhiêu vôn?
A: =p2-p1|2|V
W: p2+p1; abs(p1)+abs(p2)+0.2; (p2-p1)/2
E: $E^\circ_{pin}=E^\circ_{(+)}-E^\circ_{(-)}={=p2}-({=p1})={=p2-p1|2}$ V.
I: Pin điện hoá {=p0} có thế điện cực chuẩn của hai cặp oxi hoá – khử lần lượt là {=p1} V và {=p2} V.
S: Sức điện động chuẩn của pin là {#p2-p1|2} V.
S!: Kim loại có thế điện cực chuẩn nhỏ hơn đóng vai trò anode (cực âm).
S!: Ở anode xảy ra quá trình oxi hoá.
S?: Trong pin điện hoá, electron di chuyển từ cathode sang anode ở mạch ngoài.

# 12|5|Bài 20.|VD|Luyện gang từ quặng hematite
V: m=1..200; p=60..95:5; H=80..98:2
Q: Luyện gang từ {=m} tấn quặng hematite chứa {=p}% Fe₂O₃, hiệu suất {=H}%. Khối lượng Fe thu được là bao nhiêu tấn (làm tròn hàng phần trăm)?
A: =m*p/100*112/160*H/100|2|tấn
W: m*p/100*56/160*H/100; m*p/100*112/160; m*p/100*H/100
E: $m_{Fe}={=m}\cdot{=p/100}\cdot\dfrac{112}{160}\cdot{=H/100}\approx{=m*p/100*112/160*H/100|2}$ tấn.
Q: Để sản xuất {=m} tấn gang chứa 95% Fe cần bao nhiêu tấn quặng hematite chứa {=p}% Fe₂O₃, hiệu suất {=H}% (làm tròn hàng phần mười)?
A: =m*0.95*160/112/(p/100)/(H/100)|1|tấn
W: m*0.95*160/112; m*160/112/(p/100); m*0.95/(p/100)/(H/100)
E: $m_{quặng}={=m}\cdot0{,}95\cdot\dfrac{160}{112}\cdot\dfrac{1}{ {=p/100}}\cdot\dfrac{1}{ {=H/100}}\approx{=m*0.95*160/112/(p/100)/(H/100)|1}$ tấn.
I: Luyện gang từ {=m} tấn quặng hematite chứa {=p}% Fe₂O₃, hiệu suất {=H}%.
S: Khối lượng Fe₂O₃ trong quặng là {#m*p/100|2} tấn.
S: Khối lượng Fe thu được là {#m*p/100*112/160*H/100|2} tấn.
S!: Chất khử chủ yếu trong lò cao là CO.
S?: Gang là hợp kim của sắt với carbon, trong đó hàm lượng carbon dưới 0,01%.

# 12|5|Bài 21.|TH|Điện phân nóng chảy nhôm oxide
V: m=1..100; H=80..100:2
Q: Điện phân nóng chảy {=m} tấn Al₂O₃ với hiệu suất {=H}% thu được bao nhiêu tấn nhôm (làm tròn hàng phần trăm)?
A: =m*54/102*H/100|2|tấn
W: m*27/102*H/100; m*54/102; m*H/100
E: $\mathrm{2Al_2O_3\to4Al+3O_2}$: $m_{Al}={=m}\cdot\dfrac{54}{102}\cdot{=H/100}\approx{=m*54/102*H/100|2}$ tấn.
I: Điện phân nóng chảy {=m} tấn Al₂O₃ (có mặt cryolite), hiệu suất {=H}%.
S: Khối lượng nhôm thu được là {#m*54/102*H/100|2} tấn.
S!: Cryolite giúp hạ nhiệt độ nóng chảy của Al₂O₃.
S!: Nhôm được tạo thành ở cathode.
S?: Có thể điều chế nhôm bằng cách dùng CO khử Al₂O₃ ở nhiệt độ cao.

# 12|6|Bài 25.|VD|Cặn đá vôi trong ấm đun nước
V: c=80..300:10; V=50..1000:50
Q: Nước giếng ở một vùng núi đá vôi chứa {=c} mg/L ion Ca²⁺. Đun sôi {=V} lít nước này, nếu toàn bộ Ca²⁺ kết tủa thành CaCO₃ thì khối lượng cặn là bao nhiêu gam?
A: =c*V/1000*100/40||g
W: c*V/1000; c*V/1000*40/100; c*V*100/40
E: $m_{Ca}={=c*V/1000}$ g; $m_{CaCO_3}={=c*V/1000}\cdot\dfrac{100}{40}={=c*V/1000*100/40}$ g.
I: Nước giếng chứa {=c} mg/L ion Ca²⁺ dưới dạng Ca(HCO₃)₂; đun sôi {=V} lít nước.
S: Khối lượng Ca²⁺ trong lượng nước trên là {#c*V/1000} g.
S: Khối lượng cặn CaCO₃ tối đa là {#c*V/1000*100/40} g.
S!: Nước chứa nhiều ion Ca²⁺, Mg²⁺ là nước cứng.
S!: Có thể dùng giấm ăn để làm sạch cặn CaCO₃ trong ấm.

# 12|7|Bài 27.|TH|Gỉ sắt
V: k=1..200; m=r(5.6*k,1)
Q: Một thanh sắt {=m} kg bị gỉ hoàn toàn thành Fe₂O₃. Khối lượng gỉ sắt tạo thành là bao nhiêu kg?
A: =m/56/2*160||kg
W: m/56*160; m/56*72; m*160/56/4
E: $n_{Fe_2O_3}=\dfrac12n_{Fe}$ nên $m={=m}\cdot\dfrac{160}{112}={=m/56/2*160}$ kg.
I: Một thanh sắt {=m} kg bị gỉ hoàn toàn thành Fe₂O₃.
S: Số kmol sắt ban đầu là {#m/56|2} kmol.
S: Khối lượng gỉ sắt tạo thành là {#m/56/2*160} kg.
S!: Sơn, mạ, bôi dầu mỡ là các biện pháp bảo vệ bề mặt chống ăn mòn kim loại.
S?: Sắt để trong không khí khô không có hơi nước sẽ bị gỉ nhanh hơn trong không khí ẩm.

# 10|2|Bài 10.|NB|Loại liên kết hoá học|mc
V: x=[NaCl/liên kết ion||MgO/liên kết ion||KCl/liên kết ion||CaF₂/liên kết ion||H₂/liên kết cộng hoá trị không phân cực||Cl₂/liên kết cộng hoá trị không phân cực||O₂/liên kết cộng hoá trị không phân cực||N₂/liên kết cộng hoá trị không phân cực||HCl/liên kết cộng hoá trị phân cực||H₂O/liên kết cộng hoá trị phân cực||NH₃/liên kết cộng hoá trị phân cực||HF/liên kết cộng hoá trị phân cực||Cu/liên kết kim loại||Fe/liên kết kim loại||Al/liên kết kim loại]
Q: Trong chất {=x0}, các nguyên tử liên kết với nhau bằng
A: {=x1}
W: liên kết ion || liên kết cộng hoá trị không phân cực || liên kết cộng hoá trị phân cực || liên kết kim loại || liên kết hydrogen
E: {=x0}: {=x1}.

# 10|2|Bài 12.|TH|Hiệu độ âm điện và loại liên kết|mc
V: x=[Na/0.93||K/0.82||Mg/1.31||Ca/1.00||Al/1.61||H/2.20||C/2.55||Li/0.98]; y=[F/3.98||O/3.44||Cl/3.16||N/3.04||Br/2.96||S/2.58]
Q: Biết độ âm điện của {=x0} là {=x1} và của {=y0} là {=y1}. Theo hiệu độ âm điện, liên kết giữa {=x0} và {=y0} thuộc loại
A: {=abs(y1-x1)>=1.7?'liên kết ion':abs(y1-x1)>=0.4?'liên kết cộng hoá trị phân cực':'liên kết cộng hoá trị không phân cực'}
W: liên kết ion || liên kết cộng hoá trị phân cực || liên kết cộng hoá trị không phân cực || liên kết kim loại
E: $\Delta\chi=|{=y1}-{=x1}|={=abs(y1-x1)|2}$; quy ước: $\Delta\chi\ge1{,}7$: ion; $0{,}4\le\Delta\chi<1{,}7$: cộng hoá trị phân cực; $<0{,}4$: cộng hoá trị không phân cực.

# 10|3|Bài 15.|VD|Chuẩn độ oxi hoá – khử (KMnO₄)
V: V=[10,20,25]; c=[0.01,0.02,0.05]; Vk=5..25
Q: Chuẩn độ {=V} mL dung dịch FeSO₄ (môi trường H₂SO₄) cần vừa đủ {=Vk} mL dung dịch KMnO₄ {=c} M. Biết $\mathrm{MnO_4^-+5Fe^{2+}+8H^+\to Mn^{2+}+5Fe^{3+}+4H_2O}$. Nồng độ FeSO₄ là bao nhiêu M (làm tròn hàng phần nghìn)?
A: =5*c*Vk/V|3|M
W: c*Vk/V; 5*c*V/Vk; c*Vk/(5*V)
E: $n_{Fe^{2+}}=5n_{MnO_4^-}=5\cdot{=c}\cdot{=Vk/1000}$ mol; $C={=5*c*Vk/V|3}$ M.
I: Chuẩn độ {=V} mL dung dịch FeSO₄ (môi trường acid) bằng {=Vk} mL dung dịch KMnO₄ {=c} M.
S: Số mol KMnO₄ đã dùng là {#c*Vk/1000} mol.
S: Nồng độ FeSO₄ là {#5*c*Vk/V|3} M.
S!: Trong phản ứng, KMnO₄ đóng vai trò chất oxi hoá.
S?: Ion Fe²⁺ bị khử thành Fe³⁺ trong phản ứng.

# 10|4|Bài 17.|VD|Enthalpy tạo thành và nhiệt phản ứng
V: x=[CH₄/-74.9/1/2||C₂H₆/-84.7/2/3||C₃H₈/-103.8/3/4||C₂H₄/52.4/2/2||C₂H₂/227.4/2/1]; n=1..20
Q: Cho enthalpy tạo thành chuẩn (kJ/mol): {=x0}: {=x1}; CO₂(g): −393,5; H₂O(l): −285,8. Biến thiên enthalpy chuẩn của phản ứng đốt cháy hoàn toàn {=n} mol {=x0} là bao nhiêu kJ (làm tròn hàng phần mười)?
A: =n*(x2*(-393.5)+x3*(-285.8)-x1)|1|kJ
W: n*(x2*(-393.5)+x3*(-285.8)+x1); n*(-393.5-285.8-x1); x2*(-393.5)+x3*(-285.8)-x1
E: Với 1 mol: $\Delta_rH^\circ={=x2}(-393{,}5)+{=x3}(-285{,}8)-({=x1})\approx{=x2*(-393.5)+x3*(-285.8)-x1|1}$ kJ; nhân với {=n}: {=n*(x2*(-393.5)+x3*(-285.8)-x1)|1} kJ.

# 11|2|Bài 11.|VD|Lập công thức phân tử hợp chất hữu cơ
V: x=[C₂H₆O (ethanol)/2/6/1/46||C₂H₄O₂ (acetic acid)/2/4/2/60||C₃H₆O (acetone)/3/6/1/58||C₆H₁₂O₆ (glucose)/6/12/6/180||CH₄O (methanol)/1/4/1/32||C₃H₈O (propanol)/3/8/1/60]
Q: Một hợp chất hữu cơ X chứa C, H, O có phân tử khối {=x4}. Phần trăm khối lượng carbon trong X là {=r(12*x1/x4*100,2)}%, hydrogen là {=r(x2/x4*100,2)}%. Số nguyên tử carbon trong một phân tử X là
A: =x1
W: x2; x3; x1+1
E: $n_C=\dfrac{ {=x4}\cdot{=r(12*x1/x4*100,2)}\%}{12}\approx{=x1}$; X là {=x0}.
I: Hợp chất X chứa C, H, O có M = {=x4}, %C = {=r(12*x1/x4*100,2)}%, %H = {=r(x2/x4*100,2)}%.
S: Số nguyên tử C trong X là {#x1}.
S: Số nguyên tử H trong X là {#x2}.
S: Phần trăm khối lượng oxygen trong X là {#r(16*x3/x4*100,2)}%.
S!: Có thể dùng phổ khối lượng (MS) để xác định phân tử khối của X.

# 11|4|Bài 21.|TH|Độ cồn trong dung dịch sát khuẩn
V: d=[60,65,70,75,80,90,96]; V=[50,100,250,500,1000]; x=[dung dịch rửa tay khô||cồn y tế||dung dịch sát khuẩn bề mặt]
?: (x!=='dung dịch rửa tay khô'||d<=80)
Q: Một chai {=x} có độ cồn {=d}° (tức {=d} mL ethanol trong 100 mL dung dịch), thể tích {=V} mL. Thể tích ethanol nguyên chất trong chai là bao nhiêu mL (làm tròn hàng phần mười)?
A: =V*d/100|1|mL
W: V*d; V/d; V*d/1000
E: $V_{ethanol}={=V}\cdot\dfrac{ {=d}}{100}={=V*d/100|1}$ mL. Cồn y tế dễ cháy, cần để xa nguồn lửa và không được uống.

# 12|2|Bài 9.|TH|Phản ứng của amine – aniline
V: k=1..40; m=r(0.93*k,2)
Q: Cho {=m} g aniline (C₆H₅NH₂, M = 93) tác dụng với nước bromine dư. Khối lượng kết tủa 2,4,6-tribromoaniline (M = 330) thu được là bao nhiêu gam (làm tròn hàng phần mười)?
A: =m/93*330|1|g
W: m/93*240; m*330/93/3; m/93*330/2
E: $n_{kt}=n_{aniline}=\dfrac{ {=m}}{93}$ mol; $m_{kt}\approx{=m/93*330|1}$ g.

# 12|1|Bài 6.|VD|Tinh bột – sản xuất ethanol từ gạo, sắn
V: m=1..100; p=60..85:5; H=50..85:5
Q: Từ {=m} tấn sắn khô chứa {=p}% tinh bột, sản xuất ethanol với hiệu suất cả quá trình {=H}%. Khối lượng ethanol thu được là bao nhiêu tấn (làm tròn hàng phần trăm)?
A: =m*p/100/162*2*46*H/100|2|tấn
W: m*p/100/162*46*H/100; m*p/100/180*2*46*H/100; m*p/100*2*46/162
E: $(\mathrm{C_6H_{10}O_5})_n\to n\mathrm{C_6H_{12}O_6}\to2n\mathrm{C_2H_5OH}$: $m={=m}\cdot{=p/100}\cdot\dfrac{92}{162}\cdot{=H/100}\approx{=m*p/100/162*2*46*H/100|2}$ tấn.

# 12|6|Bài 24.|TH|Kim loại kiềm tác dụng với nước
V: x=[Na/23||K/39||Li/7]; k=1..40; m=r(x1*k/100,2)
Q: Cho {=m} g kim loại {=x0} tác dụng hết với nước dư. Thể tích khí H₂ thu được (đkc, 24,79 L/mol) là bao nhiêu lít (làm tròn hàng phần nghìn)?
A: =m/x1/2*24.79|3|L
W: m/x1*24.79; m/x1/2*22.4; m/x1*24.79*2
E: $\mathrm{2M+2H_2O\to2MOH+H_2}$: $n_{H_2}=\dfrac{n_M}{2}=\dfrac{ {=m}}{2\cdot{=x1}}$ mol; $V\approx{=m/x1/2*24.79|3}$ L.
I: Cho {=m} g {=x0} tác dụng hết với nước dư.
S: Số mol {=x0} là {#m/x1|4} mol.
S: Thể tích H₂ (đkc) thu được là {#m/x1/2*24.79|3} L.
S!: Dung dịch thu được làm phenolphthalein chuyển sang màu hồng.
S?: Kim loại kiềm được bảo quản bằng cách ngâm trong nước.

# 12|7|Bài 28.|NB|Màu của ion phức và hợp chất|mc
V: x=[dung dịch CuSO₄/màu xanh lam||dung dịch FeCl₃/màu vàng nâu||dung dịch KMnO₄/màu tím||dung dịch K₂Cr₂O₇/màu da cam||kết tủa Fe(OH)₃/màu nâu đỏ||kết tủa Cu(OH)₂/màu xanh lam||dung dịch phức [Cu(NH₃)₄]²⁺/màu xanh đậm (xanh lam thẫm)||kết tủa AgCl/màu trắng]
Q: Chất/dung dịch {=x0} có
A: {=x1}
W: @x.1
E: {=x0}: {=x1}.

# 10|1|Bài 8.|TH|Xu hướng biến đổi tính chất trong bảng tuần hoàn
I: Xét các nguyên tố thuộc chu kì 3: Na, Mg, Al, Si, P, S, Cl.
S!: Theo chiều tăng điện tích hạt nhân, bán kính nguyên tử giảm dần.
S!: Theo chiều tăng điện tích hạt nhân, độ âm điện tăng dần.
S?: Tính kim loại tăng dần từ Na đến Cl.
S!: Na có tính kim loại mạnh nhất trong chu kì 3.
S?: Oxide cao nhất của Cl là base mạnh.
S!: NaOH là base mạnh, còn HClO₄ là acid mạnh.
S?: Al(OH)₃ chỉ có tính base, không có tính acid.
S!: Al(OH)₃ là hydroxide lưỡng tính.

# 10|5|Bài 19.|TH|Các yếu tố ảnh hưởng đến tốc độ phản ứng
I: Xét các biện pháp trong đời sống và sản xuất liên quan đến tốc độ phản ứng.
S!: Bảo quản thực phẩm trong tủ lạnh làm chậm tốc độ các phản ứng gây hư hỏng.
S!: Nhai kĩ thức ăn giúp tăng diện tích tiếp xúc, tiêu hoá nhanh hơn.
S!: Dùng nồi áp suất để ninh xương làm tăng nhiệt độ sôi, rút ngắn thời gian nấu.
S?: Than cục cháy nhanh hơn than tổ ong có cùng khối lượng.
S!: Enzyme là chất xúc tác sinh học làm tăng tốc độ phản ứng trong cơ thể.
S?: Tăng nồng độ chất phản ứng luôn làm giảm tốc độ phản ứng.
S!: Thổi không khí vào lò làm tăng nồng độ oxygen, than cháy mạnh hơn.

# 11|1|Bài 4.|VD|Hiệu suất tổng hợp ammonia
V: N=1..10; H=[15,20,25,30]; V2=[1,2,5,10]
Q: Trong công nghiệp, người ta cho {=N} tấn N₂ phản ứng với H₂ dư để tổng hợp NH₃, hiệu suất phản ứng {=H}%. Khối lượng NH₃ thu được là bao nhiêu tấn (làm tròn hàng phần trăm)?
A: =N/28*2*17*H/100|2|tấn
W: N/28*17*H/100; N/28*2*17; N*17/28
E: $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$: $m_{NH_3}=\dfrac{ {=N}}{28}\cdot2\cdot17\cdot{=H/100}\approx{=N/28*2*17*H/100|2}$ tấn.

# 11|5|Bài 23.|TH|Phản ứng tráng bạc của aldehyde
V: x=[methanal (HCHO)/30/4||ethanal (CH₃CHO)/44/2||propanal (C₂H₅CHO)/58/2]; m=0.2..12:0.1
Q: Cho {=m} g {=x0} (M = {=x1}) tác dụng hoàn toàn với lượng dư dung dịch AgNO₃/NH₃. Khối lượng Ag thu được là bao nhiêu gam (làm tròn hàng phần trăm)?
A: =m/x1*x2*108|2|g
W: m/x1*108; m/x1*2*108*(x2===4?1:2); m*108/x1/2
E: 1 mol {=x0} tạo {=x2} mol Ag: $m_{Ag}=\dfrac{ {=m}}{ {=x1}}\cdot{=x2}\cdot108\approx{=m/x1*x2*108|2}$ g.

# 12|2|Bài 10.|TH|Amino acid – peptide
V: n=2..20
Q: Một peptide mạch hở được tạo từ {=n} gốc amino acid. Số liên kết peptide trong phân tử là
A: =n-1
W: n; n+1; 2*n
E: Peptide tạo từ n gốc amino acid có $n-1$ liên kết peptide: {=n-1}.
Q: Khi thuỷ phân hoàn toàn 1 mol peptide mạch hở tạo từ {=n} gốc amino acid thì cần bao nhiêu mol nước?
A: =n-1||mol
W: n; n+1; n/2
E: Mỗi liên kết peptide cần 1 phân tử nước để thuỷ phân: {=n-1} mol.

# 12|5|Bài 22.|TH|Dãy điện hoá – kim loại tác dụng với muối
V: x=[Fe/56/Cu/64||Zn/65/Cu/64||Mg/24/Fe/56||Zn/65/Ag/108||Cu/64/Ag/108||Al/27/Cu/64]; m=1..20
Q: Nhúng thanh {=x0} vào dung dịch muối của {=x2}. Biết có {=m/10} mol {=x0} đã phản ứng (tỉ lệ mol 1 : 1 về số electron trao đổi, coi kim loại sinh ra bám hết vào thanh). Khối lượng {=x2} sinh ra là bao nhiêu gam (làm tròn hàng phần mười)?
?: x0!=='Al' && !(x2==='Ag')
A: =m/10*x3|1|g
W: m/10*x1; m/10*(x3-x1); m*x3
E: Cùng hoá trị II: $n_{ {=x2}}=n_{ {=x0}}={=m/10}$ mol; $m={=m/10}\cdot{=x3}={=m/10*x3|1}$ g.
I: Nhúng thanh {=x0} vào dung dịch muối của {=x2}.
S!: Kim loại {=x0} có tính khử mạnh hơn {=x2}.
S!: Ion của {=x2} bị khử thành kim loại.
S?: Kim loại {=x0} bị khử trong phản ứng.
S!: Phản ứng này thể hiện quy tắc α trong dãy điện hoá.

# 12|6|Bài 25.|TH|Ứng dụng hợp chất nhóm IA, IIA|mc
V: x=[NaHCO₃/làm bột nở, thuốc giảm thừa acid dạ dày||Na₂CO₃/sản xuất thuỷ tinh, xà phòng||CaCO₃/sản xuất vôi, xi măng||CaSO₄·2H₂O (thạch cao sống)/sản xuất xi măng||CaSO₄·0,5H₂O (thạch cao nung)/nặn tượng, đúc khuôn, bó bột khi gãy xương||Ca(OH)₂/khử chua đất, xử lí nước thải||NaCl/làm gia vị, sản xuất xút và chlorine||MgSO₄/làm thuốc nhuận tràng, phân bón]
Q: Một ứng dụng phổ biến của {=x0} là
A: {=x1}
W: @x.1
E: {=x0}: {=x1}.

# 10|6|Bài 22.|VD|Kim loại tác dụng với hydrochloric acid
V: x=[Zn/65||Fe/56||Mg/24||Ca/40]; m=1..30:0.5
Q: Hoà tan hoàn toàn {=m} g kim loại {=x0} trong dung dịch HCl dư. Thể tích khí H₂ thu được (đkc, 24,79 L/mol) là bao nhiêu lít (làm tròn hàng phần trăm)?
A: =m/x1*24.79|2|L
W: m/x1*24.79/2; m/x1*22.4; m/x1*24.79*2
E: $\mathrm{M+2HCl\to MCl_2+H_2}$: $n_{H_2}=n_M=\dfrac{ {=m}}{ {=x1}}$ mol; $V\approx{=m/x1*24.79|2}$ L.
I: Hoà tan hoàn toàn {=m} g {=x0} trong dung dịch HCl dư.
S: Số mol khí H₂ sinh ra là {#m/x1|4} mol.
S: Thể tích H₂ (đkc) là {#m/x1*24.79|2} L.
S: Số mol HCl đã phản ứng là {#2*m/x1|4} mol.
S!: Trong phản ứng, kim loại {=x0} đóng vai trò chất khử.

# 11|1|Bài 7.|VD|Pha loãng sulfuric acid đặc
V: V=0.5..10:0.5; c=0.1..3:0.1
Q: Cần bao nhiêu gam dung dịch H₂SO₄ 98% để pha thành {=V} lít dung dịch H₂SO₄ {=c} M (làm tròn hàng phần mười)?
A: =V*c*98/0.98|1|g
W: V*c*98; V*c*98*0.98; V*c/0.98
E: $m_{H_2SO_4}={=V}\cdot{=c}\cdot98={=V*c*98}$ g; $m_{dd}=\dfrac{ {=V*c*98}}{0{,}98}\approx{=V*c*98/0.98|1}$ g. Lưu ý an toàn: rót từ từ acid vào nước, không làm ngược lại.
I: Pha dung dịch H₂SO₄ {=c} M (thể tích {=V} lít) từ dung dịch H₂SO₄ 98%.
S: Số mol H₂SO₄ cần dùng là {#V*c} mol.
S: Khối lượng dung dịch H₂SO₄ 98% cần dùng là {#V*c*98/0.98|1} g.
S!: Khi pha loãng phải rót từ từ acid đặc vào nước và khuấy đều.
S?: Có thể rót nước vào acid sulfuric đặc để pha loãng nhanh hơn.

# 11|3|Bài 16.|VD|Phản ứng cộng bromine của alkene
V: x=[ethylene/28||propylene/42||but-1-ene/56]; m=1..30:0.5
Q: Dẫn {=m} g {=x0} (M = {=x1}) vào dung dịch bromine dư. Khối lượng bromine đã phản ứng là bao nhiêu gam (làm tròn hàng phần mười)?
A: =m/x1*160|1|g
W: m/x1*80; m*160/x1/2; m/x1*160*2
E: Alkene cộng 1 phân tử Br₂: $m_{Br_2}=\dfrac{ {=m}}{ {=x1}}\cdot160\approx{=m/x1*160|1}$ g.
I: Dẫn {=m} g {=x0} vào dung dịch bromine dư.
S: Số mol {=x0} là {#m/x1|3} mol.
S: Khối lượng bromine phản ứng là {#m/x1*160|1} g.
S!: Dung dịch bromine bị nhạt màu khi phản ứng với alkene.
S?: Alkane cũng làm mất màu dung dịch bromine ở điều kiện thường.

# 12|4|Bài 16.|VD|Điện phân dung dịch NaCl sản xuất xút – chlorine
V: I=[2,5,10,20,50,100]; t=[10,30,60,120]
Q: Điện phân dung dịch NaCl bão hoà có màng ngăn với dòng điện {=I} A trong {=t} phút (hiệu suất 100%, F = 96500 C/mol). Thể tích khí Cl₂ thu được ở anode (đkc, 24,79 L/mol) là bao nhiêu lít (làm tròn hàng phần trăm)?
A: =I*t*60/96500/2*24.79|2|L
W: I*t*60/96500*24.79; I*t/96500/2*24.79; I*t*60/96500/2*22.4
E: $n_e=\dfrac{It}{F}=\dfrac{ {=I}\cdot{=t*60}}{96500}$; $n_{Cl_2}=\dfrac{n_e}{2}$; $V\approx{=I*t*60/96500/2*24.79|2}$ L.
I: Điện phân dung dịch NaCl bão hoà có màng ngăn, dòng điện {=I} A, thời gian {=t} phút.
S: Số mol electron trao đổi là {#I*t*60/96500|4} mol.
S: Thể tích Cl₂ (đkc) thu được là {#I*t*60/96500/2*24.79|2} L.
S!: Ở cathode thu được khí H₂ và dung dịch NaOH.
S?: Nếu không có màng ngăn vẫn thu được NaOH tinh khiết và khí Cl₂ riêng biệt.

# 12|5|Bài 19.|VD|Xác định thành phần hợp kim
V: a=1..10; b=1..10
Q: Hoà tan hoàn toàn một hợp kim gồm {=a/10} mol Mg và {=b/10} mol Al trong dung dịch HCl dư. Thể tích H₂ thu được (đkc, 24,79 L/mol) là bao nhiêu lít (làm tròn hàng phần trăm)?
A: =(a/10+1.5*b/10)*24.79|2|L
W: (a/10+b/10)*24.79; (a/10+3*b/10)*24.79; (a/10+1.5*b/10)*22.4
E: Mg → H₂ (1 : 1); Al → 1,5 H₂: $n_{H_2}={=a/10}+1{,}5\cdot{=b/10}={=a/10+1.5*b/10}$ mol; $V\approx{=(a/10+1.5*b/10)*24.79|2}$ L.
Q: Một hợp kim gồm {=a/10} mol Mg và {=b/10} mol Al. Phần trăm khối lượng Mg trong hợp kim là (làm tròn hàng phần mười)
A: =24*a/(24*a+27*b)*100|1|%
W: a/(a+b)*100; 27*b/(24*a+27*b)*100; 24*a/(24*a+27*b)*50
E: $\%m_{Mg}=\dfrac{24\cdot{=a/10}}{24\cdot{=a/10}+27\cdot{=b/10}}\cdot100\%\approx{=24*a/(24*a+27*b)*100|1}\%$.

# 12|3|Bài 13.|TH|Vật liệu polymer|mc
V: x=[PE (polyethylene)/túi nilon, màng bọc thực phẩm||PVC (poly(vinyl chloride))/ống dẫn nước, vỏ bọc dây điện||PS (polystyrene)/hộp xốp đựng thực phẩm, vật liệu cách nhiệt||nylon-6,6/sợi dệt, dây câu cá||cao su buna/lốp xe, đế giày||PMMA (thuỷ tinh hữu cơ)/kính máy bay, kính ô tô, răng giả||teflon (PTFE)/lớp chống dính chảo, nồi]
Q: Ứng dụng phổ biến của {=x0} là
A: {=x1}
W: @x.1
T: {=x0} được dùng làm {=x1}.
E: {=x0}: {=x1}.

# 10|0|Bài 3.|TH|Cấu hình electron
V: e=[H/1/1s¹||He/2/1s²||Li/3/1s²2s¹||C/6/1s²2s²2p²||N/7/1s²2s²2p³||O/8/1s²2s²2p⁴||F/9/1s²2s²2p⁵||Ne/10/1s²2s²2p⁶||Na/11/1s²2s²2p⁶3s¹||Mg/12/1s²2s²2p⁶3s²||Al/13/1s²2s²2p⁶3s²3p¹||S/16/1s²2s²2p⁶3s²3p⁴||Cl/17/1s²2s²2p⁶3s²3p⁵||K/19/1s²2s²2p⁶3s²3p⁶4s¹]
Q: Cấu hình electron của nguyên tử {=e0} (Z = {=e1}) là
A: {=e2}
W: @e.2
T: Nguyên tử {=e0} (Z = {=e1}) có cấu hình electron {=e2}.
E: {=e0}: {=e2}.

# 10|3|Bài 30.|VD|Luyện gang thép từ quặng hematite
V: m=[1,2,5,10,20]; p=[60,64,70,75,80,85]; hs=[80,85,90,95]
Q: Một loại quặng hematite chứa {=p}% Fe₂O₃ về khối lượng. Dùng CO khử Fe₂O₃ trong {=m} tấn quặng này với hiệu suất {=hs}%. Khối lượng sắt thu được là bao nhiêu tấn (làm tròn hàng phần trăm)?
A: =m*p/100*112/160*hs/100|2|tấn
W: m*p/100*56/160*hs/100; m*p/100*112/160; m*p/100*hs/100
E: $m_{Fe_2O_3}={=m*p/100}$ tấn; $m_{Fe}={=m*p/100}\cdot\dfrac{112}{160}\cdot{=hs/100}\approx{=m*p/100*112/160*hs/100|2}$ tấn.
I: Dùng CO khử Fe₂O₃ trong {=m} tấn quặng hematite chứa {=p}% Fe₂O₃, hiệu suất {=hs}%: $\mathrm{Fe_2O_3+3CO\xrightarrow{t^\circ}2Fe+3CO_2}$.
S!: Trong phản ứng, CO đóng vai trò chất khử.
S: Khối lượng Fe₂O₃ có trong quặng là {#m*p/100} tấn.
S: Khối lượng sắt thu được khoảng {#m*p/100*112/160*hs/100|2} tấn.
S?: Trong phản ứng, Fe₂O₃ đóng vai trò chất khử.

# 11|2|Bài 30.|VD|Đốt cháy alkane
V: x=[methane/1||ethane/2||propane/3||butane/4||pentane/5||hexane/6]; a=[0.1,0.15,0.2,0.25,0.3,0.4,0.5]
Q: Đốt cháy hoàn toàn {=a} mol {=x0} ($\mathrm{C_{ {=x1}}H_{ {=2*x1+2}}}$) trong oxygen dư. Số mol nước thu được là
A: =a*(x1+1)|2|mol
W: a*x1; a*(2*x1+2); a*(x1+2)
E: $\mathrm{C_nH_{2n+2}}\to n\,\mathrm{CO_2}+(n+1)\,\mathrm{H_2O}$: $n_{H_2O}={=a}\cdot{=x1+1}={=a*(x1+1)|2}$ mol.
Q: Đốt cháy hoàn toàn {=a} mol {=x0} trong oxygen dư. Thể tích khí CO₂ thu được ở điều kiện chuẩn (24,79 L/mol) là bao nhiêu lít (làm tròn hàng phần trăm)?
A: =a*x1*24.79|2|L
W: a*(x1+1)*24.79; a*x1*22.4; a*2*x1*24.79
E: $n_{CO_2}={=a}\cdot{=x1}={=a*x1|2}$ mol $\Rightarrow V\approx{=a*x1*24.79|2}$ L.
I: Đốt cháy hoàn toàn {=a} mol {=x0} ($\mathrm{C_{ {=x1}}H_{ {=2*x1+2}}}$) trong oxygen dư.
S: Số mol CO₂ thu được là {#a*x1|2} mol.
S!: Số mol H₂O thu được lớn hơn số mol CO₂.
S: Số mol O₂ đã phản ứng là {#a*(3*x1+1)/2|3} mol.
S?: {=x0} làm mất màu dung dịch bromine ở điều kiện thường.

# 12|4|Bài 30.|VD|Định luật Faraday – điện phân, mạ điện
V: x=[CuSO₄/Cu/64/2||AgNO₃/Ag/108/1]; I=[1,2,2.5,3,4,5]; t=[965,1930,2895,3860,4825,9650]
Q: Điện phân dung dịch {=x0} với điện cực trơ, cường độ dòng điện {=I} A trong {=t} giây (hiệu suất 100%, $F=96\,500$ C/mol). Khối lượng kim loại {=x1} bám vào cathode là bao nhiêu gam (làm tròn hàng phần trăm)?
A: =x2*I*t/(x3*96500)|2|g
W: 2*x2*I*t/(x3*96500); x2*I*t/(2*x3*96500); I*t/(x3*96500)
E: $m=\dfrac{AIt}{nF}=\dfrac{ {=x2}\cdot{=I}\cdot{=t}}{ {=x3}\cdot96500}\approx{=x2*I*t/(x3*96500)|2}$ g.
I: Điện phân dung dịch {=x0} (điện cực trơ) với dòng điện {=I} A trong {=t} s, hiệu suất 100%.
S: Số mol electron trao đổi là {#I*t/96500|3} mol.
S: Khối lượng {=x1} thu được ở cathode khoảng {#x2*I*t/(x3*96500)|2} g.
S!: Ở cathode xảy ra quá trình khử ion kim loại.
S?: Ở anode xảy ra quá trình khử.

# 12|1|Bài 31.|VD|Thuỷ phân tinh bột thành glucose
V: m=[1,1.62,2,3.24,5,8.1,10,16.2]; hs=[60,70,75,80,85,90]; u=[tấn||kg]
Q: Thuỷ phân {=m} {=u} tinh bột với hiệu suất {=hs}%. Khối lượng glucose thu được là bao nhiêu {=u} (làm tròn hàng phần trăm)?
A: =m*180/162*hs/100|2
W: m*162/180*hs/100; m*180/162; m*hs/100
E: $(\mathrm{C_6H_{10}O_5})_n+n\mathrm{H_2O}\to n\mathrm{C_6H_{12}O_6}$: $m={=m}\cdot\dfrac{180}{162}\cdot{=hs/100}\approx{=m*180/162*hs/100|2}$ {=u}.
I: Thuỷ phân {=m} {=u} tinh bột với hiệu suất {=hs}%.
S: Theo lí thuyết (hiệu suất 100%), khối lượng glucose thu được khoảng {#m*180/162|2} {=u}.
S: Khối lượng glucose thực tế thu được khoảng {#m*180/162*hs/100|2} {=u}.
S!: Sản phẩm cuối cùng của phản ứng thuỷ phân hoàn toàn tinh bột là glucose.
S?: Tinh bột và glucose có cùng công thức phân tử.

# 10|0|Bài 31.|VD|Nguyên tử khối trung bình
V: a1=10..60; dd=[1,2]; x=[10,20,25,30,40,55,60,70,75,80,90]
Q: Nguyên tố X có hai đồng vị bền với số khối {=a1} và {=a1+dd}; đồng vị có số khối {=a1} chiếm {=x}% số nguyên tử. Nguyên tử khối trung bình của X (coi nguyên tử khối bằng số khối) là bao nhiêu (làm tròn hàng phần trăm)?
A: =(a1*x+(a1+dd)*(100-x))/100|2
W: (a1+a1+dd)/2; (a1*(100-x)+(a1+dd)*x)/100; a1+dd*x/100
E: $\overline A=\dfrac{ {=a1}\cdot{=x}+{=a1+dd}\cdot{=100-x}}{100}={=(a1*x+(a1+dd)*(100-x))/100|2}$.
I: Nguyên tố X có hai đồng vị với số khối {=a1} (chiếm {=x}%) và {=a1+dd} (chiếm {=100-x}%).
S: Đồng vị có số khối {=a1+dd} chiếm {#100-x}% số nguyên tử.
S: Nguyên tử khối trung bình của X khoảng {#(a1*x+(a1+dd)*(100-x))/100|2}.
S!: Các đồng vị của cùng một nguyên tố có cùng số proton.
S?: Các đồng vị của cùng một nguyên tố có cùng số neutron.

# 11|0|Bài 31.|VD|Hằng số cân bằng Kc
V: c1=[0.01,0.02,0.03,0.04,0.05,0.06,0.08,0.1]; c2=[0.01,0.02,0.04,0.05,0.1,0.2]
Q: Xét cân bằng $\mathrm{N_2O_4(g)\rightleftharpoons 2NO_2(g)}$ ở nhiệt độ không đổi. Tại trạng thái cân bằng, $[\mathrm{NO_2}]={=c1}$ M và $[\mathrm{N_2O_4}]={=c2}$ M. Hằng số cân bằng $K_C$ bằng (làm tròn hàng phần nghìn)
A: =c1*c1/c2|3
W: c1/c2; c2/(c1*c1); 2*c1/c2
E: $K_C=\dfrac{[\mathrm{NO_2}]^2}{[\mathrm{N_2O_4}]}=\dfrac{ {=c1}^2}{ {=c2}}\approx{=c1*c1/c2|3}$.
I: Cân bằng $\mathrm{N_2O_4(g)\rightleftharpoons 2NO_2(g)}$ có $[\mathrm{NO_2}]={=c1}$ M, $[\mathrm{N_2O_4}]={=c2}$ M.
S: Hằng số cân bằng $K_C$ khoảng {#c1*c1/c2|3}.
S!: Biểu thức $K_C$ của cân bằng này là $\dfrac{[\mathrm{NO_2}]^2}{[\mathrm{N_2O_4}]}$.
S!: Hằng số cân bằng $K_C$ chỉ phụ thuộc vào nhiệt độ.
S?: Thêm chất xúc tác làm cân bằng chuyển dịch theo chiều thuận.

# 12|5|Bài 32.|VD|Ngâm đinh sắt trong dung dịch CuSO₄
V: n=[0.01,0.02,0.025,0.03,0.04,0.05,0.08,0.1]
Q: Ngâm một đinh sắt (dư) vào dung dịch chứa {=n} mol CuSO₄. Sau khi phản ứng xảy ra hoàn toàn, khối lượng đinh sắt tăng thêm bao nhiêu gam?
A: =n*8||g
W: n*64; n*56; n*120
E: $\mathrm{Fe+CuSO_4\to FeSO_4+Cu}$: mỗi mol Fe tan (56 g) tạo 1 mol Cu (64 g) bám vào → tăng 8 g/mol; $\Delta m={=n}\cdot8={=n*8}$ g.
I: Ngâm đinh sắt (dư) vào dung dịch chứa {=n} mol CuSO₄, phản ứng hoàn toàn.
S: Khối lượng Cu bám vào đinh sắt là {#n*64} g.
S: Khối lượng Fe đã tan là {#n*56} g.
S!: Dung dịch sau phản ứng nhạt màu xanh dần.
S?: Trong phản ứng, ion Cu²⁺ đóng vai trò chất khử.
`,
sinh: String.raw`
# 10|2|Bài 7.|TH|Kích thước tế bào dưới kính hiển vi
V: d=0.5..30:0.5; k=[40,100,400,1000]; c=[tế bào biểu bì hành||tế bào hồng cầu||trùng giày||tế bào lá thài lài tía||vi khuẩn lactic]
Q: Quan sát {=c} dưới kính hiển vi có độ phóng đại {=k} lần, ảnh đo được dài {=d} mm. Kích thước thật của tế bào là bao nhiêu μm (làm tròn hàng phần mười)?
A: =d*1000/k|1|μm
W: d/k; d*k; d*100/k
E: Kích thước thật = kích thước ảnh : độ phóng đại $=\dfrac{ {=d}\cdot1000}{ {=k}}\approx{=d*1000/k|1}$ μm.

# 10|2|Bài 7.|VD|Tỉ lệ S/V và kích thước tế bào
V: a=0.5..40:0.5
Q: Coi một tế bào là hình lập phương cạnh {=a} μm. Tỉ lệ diện tích bề mặt / thể tích (S/V) của tế bào là bao nhiêu μm⁻¹ (làm tròn hàng phần trăm)?
A: =6/a|2|μm⁻¹
W: a/6; 6*a; 4/a
E: $\dfrac SV=\dfrac{6a^2}{a^3}=\dfrac6a\approx{=6/a|2}$.
I: Coi một tế bào là hình lập phương cạnh {=a} μm.
S: Diện tích bề mặt tế bào là {#6*a*a} μm².
S: Thể tích tế bào là {#a**3} μm³.
S: Tỉ lệ S/V của tế bào là {#6/a|2} μm⁻¹.
S!: Tế bào càng nhỏ thì tỉ lệ S/V càng lớn, trao đổi chất với môi trường càng thuận lợi.

# 10|5|Bài 16.|VD|Nguyên phân – số tế bào và nhiễm sắc thể
V: x=[người/46||ruồi giấm/8||đậu Hà Lan/14||lúa nước/24||ngô/20||mèo/38||cà chua/24||gà/78]; k=1..6; a=1..10
Q: Có {=a} tế bào {=x0} (2n = {=x1}) cùng nguyên phân liên tiếp {=k} lần. Tổng số tế bào con tạo thành là
A: =a*2**k
W: a*2*k; 2**k; a*(2**k-1)
E: Mỗi tế bào tạo $2^{ {=k}}$ tế bào con: $ {=a}\cdot2^{ {=k}}={=a*2**k}$.
Q: Có {=a} tế bào {=x0} (2n = {=x1}) cùng nguyên phân liên tiếp {=k} lần. Môi trường nội bào cung cấp nguyên liệu tương đương bao nhiêu nhiễm sắc thể đơn?
A: =a*x1*(2**k-1)
W: a*x1*2**k; x1*(2**k-1); a*x1*k
E: $N=a\cdot2n\cdot(2^k-1)={=a}\cdot{=x1}\cdot{=2**k-1}={=a*x1*(2**k-1)}$.
I: Một tế bào {=x0} (2n = {=x1}) nguyên phân liên tiếp {=k} lần.
S: Số tế bào con tạo thành là {#2**k}.
S: Tổng số nhiễm sắc thể trong các tế bào con là {#x1*2**k}.
S: Ở kì giữa, mỗi tế bào có {#x1} nhiễm sắc thể kép.
S!: Các tế bào con có bộ nhiễm sắc thể giống hệt tế bào mẹ.

# 10|5|Bài 17.|TH|Giảm phân và tạo giao tử
V: a=2..40; sx=[đực/4/tinh trùng||cái/1/trứng]; x=[người/46||ruồi giấm/8||lúa nước/24||gà/78]
Q: Có {=a} tế bào sinh dục chín (giới {=sx0}) của {=x0} (2n = {=x1}) giảm phân bình thường. Số {=sx2} tạo thành là
A: =a*sx1
W: a*(sx1===4?1:4); a*2; a*8
E: Mỗi tế bào sinh {=sx2} tạo {=sx1} {=sx2}: $ {=a}\cdot{=sx1}={=a*sx1}$.
I: Tế bào sinh dục chín (giới {=sx0}) của {=x0} (2n = {=x1}) giảm phân bình thường.
S: Mỗi giao tử tạo thành có {#x1/2} nhiễm sắc thể.
S: Từ {=a} tế bào tạo ra {#a*sx1} {=sx2}.
S!: Giảm phân gồm hai lần phân bào liên tiếp nhưng nhiễm sắc thể chỉ nhân đôi một lần.
S?: Trao đổi chéo giữa các chromatid xảy ra ở kì giữa của giảm phân II.

# 10|6|Bài 22.|VD|Sinh trưởng của quần thể vi khuẩn
V: N=[100,200,500,1000,2000]; g=[20,30,40,60]; t=1..5
Q: Một loài vi khuẩn trong điều kiện nuôi cấy tối ưu có thời gian thế hệ {=g} phút. Từ {=N} tế bào ban đầu, sau {=t} giờ (không có pha tiềm phát) số tế bào là
A: =N*2**(t*60/g)
W: N*2*t*60/g; N*2**(t*60/g-1); 2**(t*60/g)
E: Số thế hệ $n=\dfrac{ {=t*60}}{ {=g}}={=t*60/g}$; $N_t={=N}\cdot2^{ {=t*60/g}}={=N*2**(t*60/g)}$.
I: Nuôi cấy {=N} vi khuẩn, thời gian thế hệ {=g} phút, không có pha tiềm phát, trong {=t} giờ.
S: Số thế hệ là {#t*60/g}.
S: Số tế bào sau {=t} giờ là {#N*2**(t*60/g)}.
S!: Trong pha luỹ thừa, quần thể vi khuẩn tăng theo cấp số nhân.
S?: Nuôi cấy không liên tục không có pha suy vong.

# 10|4|Bài 14.|TH|Phân giải glucose tạo ATP
V: n=1..120; a=[30,32]
Q: Theo SGK, phân giải hiếu khí hoàn toàn 1 phân tử glucose tạo khoảng {=a} ATP. Phân giải hoàn toàn {=n} phân tử glucose tạo khoảng bao nhiêu ATP?
A: =n*a
W: n*2; n*a/2; n+a
E: $ {=n}\cdot{=a}={=n*a}$ ATP.
Q: Đường phân 1 phân tử glucose tạo 2 ATP (thu được thực). Từ {=n} phân tử glucose, quá trình lên men (chỉ qua đường phân) tạo được bao nhiêu ATP?
A: =2*n
W: n*a; 4*n; n
E: Lên men chỉ thu ATP từ đường phân: $2\cdot{=n}={=2*n}$ ATP.

# 11|0|Bài 3.|VD|Quang hợp – lượng CO₂ hấp thụ
V: m=18..3600:18
Q: Theo phương trình tổng quát của quang hợp $\mathrm{6CO_2+6H_2O\to C_6H_{12}O_6+6O_2}$, để tổng hợp {=m} g glucose, cây cần hấp thụ bao nhiêu gam CO₂?
A: =m/180*6*44|1|g
W: m/180*44; m/180*6*32; m*6
E: $n_{glucose}=\dfrac{ {=m}}{180}$; $m_{CO_2}=6\cdot44\cdot n\approx{=m/180*6*44|1}$ g.
Q: Theo phương trình tổng quát của quang hợp, khi tổng hợp {=m} g glucose, cây giải phóng bao nhiêu gam O₂?
A: =m/180*6*32|1|g
W: m/180*32; m/180*6*44; m*32/180
E: $m_{O_2}=6\cdot32\cdot\dfrac{ {=m}}{180}\approx{=m/180*6*32|1}$ g.
I: Một cây tổng hợp được {=m} g glucose nhờ quang hợp.
S: Số mol glucose tạo thành là {#m/180} mol.
S: Khối lượng CO₂ cây hấp thụ là {#m/180*6*44|1} g.
S: Khối lượng O₂ giải phóng là {#m/180*6*32|1} g.
S!: Oxygen giải phóng trong quang hợp có nguồn gốc từ nước.

# 11|0|Bài 6.|TH|Chỉ số khối cơ thể (BMI)
V: m=40..90; h=150..185
Q: Một học sinh nặng {=m} kg, cao {=h} cm. Chỉ số khối cơ thể BMI = cân nặng (kg) : [chiều cao (m)]² của bạn là (làm tròn hàng phần mười)
A: =m/(h/100)**2|1
W: m/h*100; m/(h/100); m/(h/100)**2/2
E: $BMI=\dfrac{ {=m}}{ {=h/100}^2}\approx{=m/(h/100)**2|1}$. Chỉ số BMI chỉ mang tính tham khảo, cần kết hợp tư vấn y tế.

# 11|0|Bài 8.|TH|Lưu lượng tim và huyết áp
V: n=55..100; v=50..90:5
I: Tim của một người đập {=n} lần/phút, mỗi lần tâm thất trái tống {=v} mL máu.
S: Lượng máu tim bơm vào động mạch chủ trong 1 phút là {#n*v/1000|2} lít.
S: Thời gian của một chu kì tim là {#60/n|2} s.
S!: Hệ tuần hoàn của người là hệ tuần hoàn kín, kép.
S?: Máu trong động mạch phổi giàu O₂.

# 11|1|Bài 15.|TH|Tốc độ lan truyền xung thần kinh
V: v=[0.5,1,2,3,5,10,20,50,80,100,120]; d=0.1..2:0.05
Q: Xung thần kinh lan truyền trên một sợi thần kinh với tốc độ {=v} m/s. Thời gian xung đi hết {=d} m là bao nhiêu mili giây (làm tròn hàng phần mười)?
A: =d/v*1000|1|ms
W: v/d; d/v; d*v
E: $t=\dfrac{ {=d}}{ {=v}}$ s $\approx{=d/v*1000|1}$ ms.
I: Xét sự lan truyền xung thần kinh trên sợi thần kinh.
S!: Trên sợi có bao myelin, xung thần kinh lan truyền theo kiểu nhảy cóc.
S!: Sợi có bao myelin dẫn truyền nhanh hơn sợi không có bao myelin.
S?: Xung thần kinh truyền qua synapse theo hai chiều.
S: Với tốc độ {=v} m/s, xung đi hết {=d} m trong {#d/v*1000|1} ms.

# 11|2|Bài 17.|TH|Hormone thực vật|mc
V: x=[auxin/kích thích sinh trưởng kéo dài tế bào, tạo rễ ở cành giâm||gibberellin/kích thích nảy mầm của hạt, tăng chiều cao cây||cytokinin/kích thích phân chia tế bào, làm chậm già hoá||ethylene/thúc quả chín, gây rụng lá||abscisic acid (ABA)/gây đóng khí khổng, duy trì trạng thái ngủ của hạt]
Q: Vai trò chủ yếu của hormone {=x0} là
A: {=x1}
W: @x.1
T: Hormone {=x0} có vai trò {=x1}.
E: {=x0}: {=x1}.

# 12|0|Bài 1.|VD|Cấu trúc gene – liên kết hydrogen
V: A=150..900:30; G=150..900:30
Q: Một gene có {=A} nucleotide loại A và {=G} nucleotide loại G. Số liên kết hydrogen của gene là
A: =2*A+3*G
W: 2*G+3*A; 2*(A+G); A+G
E: $H=2A+3G=2\cdot{=A}+3\cdot{=G}={=2*A+3*G}$.
Q: Một gene có {=A} nucleotide loại A và {=G} nucleotide loại G. Chiều dài của gene là bao nhiêu nm?
A: =(A+G)*0.34|1|nm
W: (A+G)*3.4; 2*(A+G)*0.34; (A+G)*0.34/2
E: $L=\dfrac N2\cdot0{,}34={=A+G}\cdot0{,}34\approx{=(A+G)*0.34|1}$ nm.
I: Một gene có {=A} nucleotide loại A và {=G} nucleotide loại G.
S: Tổng số nucleotide của gene là {#2*(A+G)}.
S: Số liên kết hydrogen của gene là {#2*A+3*G}.
S: Tỉ lệ phần trăm nucleotide loại A là {#A/(2*(A+G))*100|2}%.
S!: Trong phân tử DNA, A liên kết với T bằng 2 liên kết hydrogen.

# 12|0|Bài 2.|TH|Nhân đôi DNA
V: k=2..10; N=600..6000:60
Q: Một phân tử DNA nhân đôi liên tiếp {=k} lần. Số phân tử DNA con được tạo ra hoàn toàn từ nguyên liệu mới của môi trường là
A: =2**k-2
W: 2**k; 2**k-1; 2*k
E: Tổng $2^{ {=k}}$ phân tử, trong đó 2 phân tử còn mang mạch cũ: $ {=2**k}-2={=2**k-2}$.
Q: Một gene dài {=N} nucleotide (tổng hai mạch) nhân đôi liên tiếp {=k} lần. Môi trường cung cấp bao nhiêu nucleotide tự do?
A: =N*(2**k-1)
W: N*2**k; N*k; N/2*(2**k-1)
E: $N_{mt}=N(2^k-1)={=N}\cdot{=2**k-1}={=N*(2**k-1)}$.

# 12|0|Bài 3.|TH|Dịch mã – số amino acid
V: c=100..600; n=3*c
Q: Vùng mã hoá của một mRNA trưởng thành gồm {=n} nucleotide (tính từ codon mở đầu đến hết codon kết thúc). Số amino acid của chuỗi polypeptide được tổng hợp (kể cả amino acid mở đầu) là
A: =n/3-1
W: n/3; n/3-2; n
E: Số codon $=\dfrac{ {=n}}{3}={=n/3}$; codon kết thúc không mã hoá amino acid: $ {=n/3-1}$.

# 12|1|Bài 6.|VD|Lai một cặp tính trạng – xác suất
V: k=2..6; x=[đậu Hà Lan hoa tím/hoa trắng||cà chua quả đỏ/quả vàng||lúa thân cao/thân thấp||ruồi giấm mắt đỏ/mắt trắng (gene trên NST thường – giả định)]
Q: Ở {=x0} trội hoàn toàn so với {=x1}. Cho hai cây (con) dị hợp tử Aa giao phối với nhau. Xác suất để {=k} cá thể con lấy ngẫu nhiên đều mang kiểu hình lặn là (làm tròn hàng phần nghìn)
A: =(1/4)**k|3
W: (3/4)**k; 1/4; k/4
E: P(aa) = 1/4 nên P = $\left(\dfrac14\right)^{ {=k}}\approx{=(1/4)**k|3}$.
I: Cho P: Aa × Aa (A trội hoàn toàn).
S: Tỉ lệ kiểu gene ở F₁ là 1 AA : 2 Aa : 1 aa; tỉ lệ cá thể dị hợp là {#1/2}.
S: Tỉ lệ cá thể mang kiểu hình trội ở F₁ là {#3/4}.
S: Trong số cá thể kiểu hình trội, tỉ lệ thuần chủng là {#1/3|3}.
S!: Phép lai phân tích dùng để kiểm tra kiểu gene của cá thể mang kiểu hình trội.

# 12|2|Bài 15.|VD|Di truyền học người – bệnh bạch tạng
V: k=2..6; b=[bạch tạng||phenylketon niệu (PKU)||xơ nang]
Q: Bố mẹ đều có kiểu gene Aa (allele a gây bệnh {=b}, di truyền lặn trên NST thường). Xác suất để cặp vợ chồng này sinh {=k} người con đều bình thường là (làm tròn hàng phần trăm)
A: =(3/4)**k|2
W: 3/4; (1/4)**k; 1-(3/4)**k
E: P(con bình thường) = 3/4 nên P = $\left(\dfrac34\right)^{ {=k}}\approx{=(3/4)**k|2}$.
I: Bố mẹ đều dị hợp Aa về gene gây bệnh {=b} (lặn, NST thường); họ dự định sinh {=k} người con.
S: Xác suất sinh một con bị bệnh là {#1/4}.
S: Xác suất sinh một con bình thường mang gene bệnh là {#1/2}.
S: Xác suất cả {=k} người con đều bình thường là {#(3/4)**k|2}.
S: Xác suất có ít nhất một người con bị bệnh là {#1-(3/4)**k|2}.

# 12|2|Bài 14.|VD|Quần thể cân bằng Hardy – Weinberg
V: f=100..10000:100
Q: Ở một quần thể người cân bằng di truyền, cứ {=f} người có 1 người mắc một bệnh do gene lặn trên NST thường. Tần số người mang gene bệnh ở trạng thái dị hợp là (làm tròn hàng phần nghìn)
A: =2*sqrt(1/f)*(1-sqrt(1/f))|3
W: sqrt(1/f); 1/f; 2*sqrt(1/f)*(1-sqrt(1/f))/2
E: $q^2=\dfrac{1}{ {=f}}\Rightarrow q={=sqrt(1/f)|3}$; $2pq\approx{=2*sqrt(1/f)*(1-sqrt(1/f))|3}$.
I: Quần thể người cân bằng di truyền có tỉ lệ người mắc bệnh (aa) là 1/{=f}.
S: Tần số allele a là {#sqrt(1/f)|3}.
S: Tần số allele A là {#1-sqrt(1/f)|3}.
S: Tần số kiểu gene dị hợp Aa là {#2*sqrt(1/f)*(1-sqrt(1/f))|3}.
S!: Ở quần thể cân bằng, tần số allele không đổi qua các thế hệ nếu không có tác động của các nhân tố tiến hoá.

# 12|3|Bài 18.|VD|Chọn lọc tự nhiên đào thải allele lặn
V: q=0.1..0.9:0.05; n=1..10
Q: Một quần thể ngẫu phối có tần số allele lặn a là {=q}. Nếu kiểu gene aa bị chết hết ở giai đoạn phôi ở mỗi thế hệ, tần số allele a sau {=n} thế hệ là (làm tròn hàng phần trăm)
A: =q/(1+n*q)|2
W: q*(1-q)**n; q/n; q-n*q/10
E: $q_n=\dfrac{q_0}{1+nq_0}=\dfrac{ {=q}}{1+{=n}\cdot{=q}}\approx{=q/(1+n*q)|2}$.

# 12|4|Bài 22.|VD|Ước lượng kích thước quần thể (đánh dấu – bắt lại)
V: M=50..200:10; C=40..150:10; R=5..30; p=[Vườn quốc gia Tràm Chim||Vườn quốc gia Cúc Phương||hồ Ba Bể||Vườn quốc gia Yellowstone (Hoa Kỳ)||khu bảo tồn Serengeti (Tan-da-ni-a)]
?: R<min(M,C)
Q: Để ước lượng số cá thể một loài chim ở {=p}, người ta bắt và đánh dấu {=M} con rồi thả. Lần sau bắt {=C} con, có {=R} con được đánh dấu. Ước lượng kích thước quần thể là bao nhiêu cá thể (làm tròn hàng đơn vị)?
A: =M*C/R|0
W: M+C-R; M*R/C; M+C
E: $N=\dfrac{M\cdot C}{R}=\dfrac{ {=M}\cdot{=C}}{ {=R}}\approx{=M*C/R|0}$.

# 12|4|Bài 23.|VD|Tăng trưởng quần thể
V: N=1000..9000:500; b=2..8; d=1..4; t=1..6
?: b>d
Q: Một quần thể có {=N} cá thể, tỉ lệ sinh {=b}%/năm, tỉ lệ tử {=d}%/năm, không có xuất – nhập cư. Số cá thể sau {=t} năm là (làm tròn hàng đơn vị)
A: =N*(1+(b-d)/100)**t|0
W: N*(1+b/100)**t; N+(b-d)*t; N*(1+(b+d)/100)**t
E: $N_t=N_0(1+r)^t={=N}\cdot{=1+(b-d)/100}^{ {=t}}\approx{=N*(1+(b-d)/100)**t|0}$.
I: Quần thể có {=N} cá thể, tỉ lệ sinh {=b}%/năm, tỉ lệ tử {=d}%/năm, không xuất – nhập cư.
S: Tốc độ tăng trưởng của quần thể là {#b-d}%/năm.
S: Sau 1 năm quần thể có {#N*(1+(b-d)/100)|0} cá thể.
S: Sau {=t} năm quần thể có {#N*(1+(b-d)/100)**t|0} cá thể.
S!: Trong thực tế, kích thước quần thể không thể tăng mãi do giới hạn nguồn sống.

# 12|4|Bài 25.|VD|Hiệu suất sinh thái
V: E=100000..5000000:100000; k=[5,8,10,12,15,20]; L=2..5
Q: Sinh vật sản xuất trong một hệ sinh thái tích luỹ {=E} kcal. Hiệu suất sinh thái giữa các bậc dinh dưỡng liên tiếp đều là {=k}%. Năng lượng tích luỹ ở bậc dinh dưỡng cấp {=L} là bao nhiêu kcal?
A: =E*(k/100)**(L-1)
W: E*(k/100)**L; E*k/100*L; E*(k/100)**(L-2)/2
E: $E_{ {=L}}=E_1\cdot({=k/100})^{ {=L-1}}={=E*(k/100)**(L-1)}$ kcal.

# 12|4|Bài 28.|TH|Trồng cây hấp thụ CO₂
V: n=100..5000:100; c=[20,22,25]
Q: Mỗi cây xanh trưởng thành hấp thụ khoảng {=c} kg CO₂/năm. Một chiến dịch trồng {=n} cây (như phong trào “Tết trồng cây”) sẽ giúp hấp thụ khoảng bao nhiêu tấn CO₂ mỗi năm khi cây trưởng thành (làm tròn hàng phần mười)?
A: =n*c/1000|1|tấn
W: n*c/100; n*c; n/c
E: $ {=n}\cdot{=c}={=n*c}$ kg $\approx{=n*c/1000|1}$ tấn.
I: Trồng {=n} cây xanh, mỗi cây trưởng thành hấp thụ khoảng {=c} kg CO₂/năm.
S: Lượng CO₂ hấp thụ mỗi năm khoảng {#n*c/1000|1} tấn.
S: Sau 10 năm (khi cây đã trưởng thành) hấp thụ khoảng {#n*c/100|1} tấn CO₂.
S!: Trồng rừng góp phần giảm hiệu ứng nhà kính.
S?: Phá rừng không ảnh hưởng đến lượng CO₂ trong khí quyển.

# 10|3|Bài 10.|TH|Vận chuyển qua màng – thẩm thấu|mc
V: x=[ưu trương/tế bào mất nước, xảy ra co nguyên sinh||nhược trương/tế bào hút nước, trương lên||đẳng trương/tế bào không thay đổi thể tích]
Q: Đặt một tế bào thực vật vào môi trường {=x0} so với dịch tế bào. Hiện tượng xảy ra là
A: {=x1}
W: tế bào mất nước, xảy ra co nguyên sinh || tế bào hút nước, trương lên || tế bào không thay đổi thể tích || tế bào phân chia nhanh hơn
E: Môi trường {=x0}: {=x1}.

# 10|1|Bài 5.|TH|Các phân tử sinh học|mc
V: x=[glucose/carbohydrate (đường đơn)||tinh bột/carbohydrate (đường đa)||cellulose/carbohydrate (đường đa)||triglyceride/lipid||phospholipid/lipid||hemoglobin/protein||enzyme amylase/protein||DNA/nucleic acid||mRNA/nucleic acid]
Q: Chất {=x0} thuộc nhóm phân tử sinh học
A: {=x1}
W: carbohydrate (đường đơn) || carbohydrate (đường đa) || lipid || protein || nucleic acid
T: {=x0} thuộc nhóm {=x1}.
E: {=x0}: {=x1}.

# 12|3|Bài 17.|TH|Bằng chứng tiến hoá|mc
V: x=[cánh dơi và tay người/cơ quan tương đồng||cánh chim và cánh côn trùng/cơ quan tương tự||ruột thừa ở người/cơ quan thoái hoá||xương cụt ở người/cơ quan thoái hoá||chân trước của mèo và vây ngực của cá voi/cơ quan tương đồng||mang cá và mang tôm/cơ quan tương tự||gai xương rồng và tua cuốn đậu Hà Lan/cơ quan tương đồng]
Q: Cặp/ví dụ “{=x0}” là
A: {=x1}
W: cơ quan tương đồng || cơ quan tương tự || cơ quan thoái hoá || hoá thạch
E: {=x0}: {=x1}.

# 12|1|Bài 8.|VD|Lai hai cặp tính trạng phân li độc lập
V: g1=[AA/1||Aa/0.75||aa/0.5]; g2=[BB/1||Bb/0.75||bb/0.5]
Q: Cho hai cặp gene A/a, B/b phân li độc lập, trội hoàn toàn. Phép lai P: AaBb × {=g10}{=g20} cho đời con có tỉ lệ kiểu hình trội cả hai tính trạng (A-B-) là
A: =g11*g21
W: g11*g21/2; g11+g21-1+0.0625; 1-g11*g21
E: $P(A\text{-})={=g11}$, $P(B\text{-})={=g21}$ nên $P(A\text{-}B\text{-})={=g11*g21}$.
V: n=2..8
Q: Một cơ thể dị hợp tử về {=n} cặp gene phân li độc lập tự thụ phấn. Số loại giao tử tối đa của cơ thể này là
A: =2**n
W: 2*n; 3**n; 4**n
E: Mỗi cặp dị hợp cho 2 loại giao tử: $2^{ {=n}}={=2**n}$.
Q: Một cơ thể dị hợp tử về {=n} cặp gene phân li độc lập tự thụ phấn. Số loại kiểu gene tối đa ở đời con là
A: =3**n
W: 2**n; 4**n; 9*n
E: Mỗi cặp Aa × Aa cho 3 kiểu gene: $3^{ {=n}}={=3**n}$.
I: Cơ thể dị hợp tử về {=n} cặp gene phân li độc lập, trội hoàn toàn, tự thụ phấn.
S: Số loại giao tử của cơ thể là {#2**n}.
S: Số kiểu gene tối đa ở đời con là {#3**n}.
S: Số kiểu hình tối đa ở đời con là {#2**n}.
S: Tỉ lệ đời con mang toàn tính trạng lặn là {#1/4**n|4}.

# 12|1|Bài 10.|VD|Di truyền liên kết giới tính – bệnh mù màu
V: k=1..4
Q: Mẹ mang gene gây mù màu ở trạng thái dị hợp ($X^AX^a$), bố bình thường ($X^AY$). Xác suất sinh con trai bị mù màu (tính trên tổng số con) là
A: =1/4
W: 1/2; 1/8; 0
E: Con trai nhận $X^a$ từ mẹ với xác suất 1/2; xác suất sinh con trai 1/2: $\dfrac12\cdot\dfrac12=\dfrac14$.
I: Mẹ $X^AX^a$ (A: bình thường, a: mù màu), bố $X^AY$.
S: Xác suất sinh con gái bị mù màu là {#0}.
S: Xác suất một người con trai bị mù màu (biết là con trai) là {#1/2}.
S: Xác suất sinh {=k} người con trai đều bình thường (biết đều là con trai) là {#(1/2)**k|4}.
S!: Gene gây mù màu nằm trên nhiễm sắc thể X, không có allele tương ứng trên Y.

# 12|0|Bài 4.|TH|Đột biến điểm – thay đổi số liên kết hydrogen
V: A=300..900:30; G=300..900:30; t=[mất một cặp A – T/-2||thêm một cặp G – C/3||thay thế một cặp A – T bằng một cặp G – C/1||thay thế một cặp G – C bằng một cặp A – T/-1||mất một cặp G – C/-3||thêm một cặp A – T/2]
Q: Một gene có {=A} cặp A – T và {=G} cặp G – C. Gene bị đột biến {=t0}. Số liên kết hydrogen của gene đột biến là
A: =2*A+3*G+t1
W: 2*A+3*G; 2*A+3*G-t1; 2*G+3*A+t1
E: Gene ban đầu có $2\cdot{=A}+3\cdot{=G}={=2*A+3*G}$ liên kết H; đột biến làm thay đổi {=t1} liên kết: {=2*A+3*G+t1}.

# 11|0|Bài 7.|TH|Hô hấp – thông khí phổi
V: f=12..24; v=350..600:25
Q: Một người thở {=f} nhịp/phút, mỗi nhịp hít vào {=v} mL khí. Lượng khí lưu thông qua phổi trong 1 giờ là bao nhiêu lít (làm tròn hàng đơn vị)?
A: =f*v*60/1000|0|lít
W: f*v/1000; f*v*60; f*v*24/1000
E: $V={=f}\cdot{=v}\cdot60$ mL $\approx{=f*v*60/1000|0}$ lít.
I: Một người thở {=f} nhịp/phút, mỗi nhịp hít vào {=v} mL khí.
S: Lượng khí lưu thông trong 1 phút là {#f*v/1000|2} lít.
S: Lượng khí lưu thông trong 1 giờ là {#f*v*60/1000|0} lít.
S!: Trao đổi khí ở phổi diễn ra qua thành phế nang theo cơ chế khuếch tán.
S?: Hút thuốc lá không ảnh hưởng đến chức năng của phổi.

# 11|3|Bài 20.|TH|Sinh sản vô tính và nhân giống|mc
V: x=[giâm cành/rau muống, sắn, mía||chiết cành/cam, bưởi, vải||ghép cành/xoài, nhãn, hoa hồng||nuôi cấy mô/hoa lan, chuối, khoai tây sạch bệnh||trinh sản/ong (ong đực), rệp||phân đôi/trùng biến hình||nảy chồi/thuỷ tức||phân mảnh/giun dẹp]
Q: Hình thức sinh sản/nhân giống “{=x0}” thường gặp ở hoặc áp dụng cho
A: {=x1}
W: @x.1
T: Hình thức “{=x0}” thường gặp ở hoặc áp dụng cho {=x1}.
E: {=x0}: {=x1}.

# 10|6|Bài 24.|TH|Ứng dụng vi sinh vật|mc
V: x=[làm sữa chua/vi khuẩn lactic||muối dưa, cà/vi khuẩn lactic||làm bánh mì/nấm men||sản xuất cồn sinh học (lên men rượu)/nấm men||sản xuất nước mắm/vi khuẩn kị khí phân giải protein||sản xuất penicillin/nấm Penicillium||sản xuất insulin tái tổ hợp/vi khuẩn E. coli biến đổi gene||ủ phân compost/vi sinh vật phân giải cellulose]
Q: Trong công nghệ vi sinh, vi sinh vật được dùng để {=x0} là
A: {=x1}
W: vi khuẩn lactic || nấm men || nấm Penicillium || vi khuẩn E. coli biến đổi gene || vi sinh vật phân giải cellulose || vi khuẩn lam
E: {=x0}: {=x1}.

# 12|4|Bài 24.|TH|Quan hệ giữa các loài trong quần xã|mc
V: x=[vi khuẩn Rhizobium sống trong nốt sần rễ cây họ Đậu/cộng sinh||cá ép sống bám trên cá mập/hội sinh||lúa và cỏ dại cùng sống trên một ruộng/cạnh tranh||giun đũa sống trong ruột người/kí sinh||chim sáo bắt ve bét trên lưng trâu/hợp tác||hổ săn bắt nai/sinh vật này ăn sinh vật khác||tảo giáp nở hoa gây độc cho cá/ức chế – cảm nhiễm||nấm và tảo tạo thành địa y/cộng sinh]
Q: Mối quan hệ “{=x0}” thuộc kiểu quan hệ
A: {=x1}
W: cộng sinh || hội sinh || hợp tác || cạnh tranh || kí sinh || sinh vật này ăn sinh vật khác || ức chế – cảm nhiễm
T: Quan hệ “{=x0}” là quan hệ {=x1}.
E: {=x0}: {=x1}.

# 12|4|Bài 26.|TH|Sinh thái học phục hồi và phát triển bền vững
I: Xét các nhận định về bảo vệ môi trường và phát triển bền vững.
S!: Khu bảo tồn thiên nhiên giúp bảo vệ đa dạng sinh học tại chỗ.
S!: Sử dụng năng lượng tái tạo góp phần giảm phát thải khí nhà kính.
S?: Đốt rơm rạ sau thu hoạch là biện pháp bảo vệ đất được khuyến khích.
S!: Trồng rừng ngập mặn giúp bảo vệ bờ biển và là nơi sinh sản của nhiều loài thuỷ sản.
S?: Nuôi trồng thuỷ sản không cần xử lí nước thải vì nước thải không gây hại.
S!: Phân loại rác tại nguồn giúp tăng hiệu quả tái chế.
S?: Khai thác cạn kiệt tài nguyên không ảnh hưởng đến các thế hệ sau.
S!: Canh tác hữu cơ hạn chế dùng phân bón hoá học và thuốc trừ sâu tổng hợp.

# 10|0|Bài 2.|TH|Các cấp độ tổ chức của thế giới sống
I: Xét các nhận định về các cấp độ tổ chức của thế giới sống.
S!: Tế bào là đơn vị cấu trúc và chức năng cơ bản của sự sống.
S!: Các cấp độ tổ chức sống được sắp xếp từ thấp đến cao: tế bào → cơ thể → quần thể → quần xã → hệ sinh thái.
S?: Phân tử là cấp độ tổ chức sống cơ bản nhất.
S!: Các cấp độ tổ chức sống là hệ thống mở, tự điều chỉnh.
S?: Quần thể gồm nhiều loài khác nhau cùng sống trong một khu vực.
S!: Sinh quyển là cấp độ tổ chức sống lớn nhất trên Trái Đất.
S!: Thế giới sống liên tục tiến hoá.
S?: Virus là một tế bào hoàn chỉnh có khả năng sống độc lập.

# 10|2|Bài 8.|TH|Cấu trúc tế bào nhân thực
I: Xét các nhận định về cấu trúc tế bào nhân thực.
S!: Ti thể là nơi diễn ra hô hấp tế bào, cung cấp năng lượng ATP.
S!: Lục lạp chỉ có ở tế bào thực vật và tảo, là nơi diễn ra quang hợp.
S?: Tế bào động vật có thành cellulose bao bên ngoài màng sinh chất.
S!: Ribosome là nơi tổng hợp protein.
S!: Bộ máy Golgi có chức năng thu gom, đóng gói và phân phối các sản phẩm của tế bào.
S?: Tế bào nhân sơ có nhân hoàn chỉnh với màng nhân bao bọc.
S!: Lysosome chứa nhiều enzyme thuỷ phân.
S?: Không bào trung tâm lớn là đặc trưng của tế bào động vật.

# 10|4|Bài 13.|TH|Enzyme và chuyển hoá năng lượng
I: Xét các nhận định về enzyme.
S!: Enzyme là chất xúc tác sinh học, phần lớn có bản chất là protein.
S!: Mỗi enzyme thường chỉ xúc tác cho một hoặc một số phản ứng nhất định.
S?: Nhiệt độ càng cao thì hoạt tính enzyme càng mạnh, không có giới hạn.
S!: Mỗi enzyme có một nhiệt độ và pH tối ưu.
S?: Enzyme bị biến đổi và tiêu hao sau mỗi phản ứng.
S!: Chất ức chế có thể làm giảm hoặc mất hoạt tính của enzyme.
S!: ATP là “đồng tiền năng lượng” của tế bào.
S?: Enzyme làm tăng năng lượng hoạt hoá của phản ứng.

# 11|0|Bài 5.|TH|Dinh dưỡng khoáng và nitrogen ở thực vật
I: Xét các nhận định về dinh dưỡng khoáng ở thực vật.
S!: Rễ cây hấp thụ nitrogen chủ yếu ở dạng NH₄⁺ và NO₃⁻.
S!: Vi khuẩn cố định đạm có khả năng chuyển N₂ thành NH₃.
S?: Cây có thể hấp thụ trực tiếp N₂ trong không khí qua lá.
S!: Thiếu nitrogen, lá cây thường có màu vàng nhạt.
S!: Bón phân hợp lí cần đúng loại, đúng liều lượng, đúng thời điểm và đúng cách.
S?: Bón càng nhiều phân thì năng suất cây trồng càng cao, không gây hại.
S!: Magnesium là thành phần của diệp lục.

# 12|1|Bài 11.|TH|Đột biến nhiễm sắc thể
I: Xét các nhận định về đột biến nhiễm sắc thể.
S!: Hội chứng Down ở người do có 3 nhiễm sắc thể số 21.
S!: Đột biến đa bội thường gặp ở thực vật, ít gặp ở động vật.
S?: Đột biến mất đoạn không ảnh hưởng đến sức sống của thể đột biến.
S!: Thể đa bội lẻ thường bất thụ.
S!: Dưa hấu tam bội không hạt là ứng dụng của đột biến đa bội.
S?: Thể một nhiễm có bộ nhiễm sắc thể 2n + 1.
S!: Đột biến đảo đoạn làm thay đổi trình tự phân bố gene trên nhiễm sắc thể.

# 12|3|Bài 19.|TH|Cơ chế tiến hoá
I: Xét các nhận định về các nhân tố tiến hoá.
S!: Chọn lọc tự nhiên là nhân tố quy định chiều hướng tiến hoá.
S!: Đột biến là nguồn nguyên liệu sơ cấp của tiến hoá.
S?: Giao phối ngẫu nhiên làm thay đổi tần số allele của quần thể.
S!: Phiêu bạt di truyền có tác động mạnh đối với quần thể nhỏ.
S!: Dòng gene có thể mang allele mới vào quần thể.
S?: Chọn lọc tự nhiên tạo ra các allele mới trong quần thể.
S!: Cách li sinh sản là dấu hiệu đánh dấu sự hình thành loài mới.

# 10|1|Bài 6.|VD|Thành phần nguyên tố và nước trong cơ thể
V: m=30..90; p=[60,62,65,70]
Q: Nước chiếm khoảng {=p}% khối lượng cơ thể người. Một người nặng {=m} kg có khoảng bao nhiêu kg nước (làm tròn hàng phần mười)?
A: =m*p/100|1|kg
W: m/p; m*(100-p)/100; m*p/10
E: $ {=m}\cdot{=p/100}\approx{=m*p/100|1}$ kg.
V: L=[1.5,2,2.5]; w=1..4
Q: Một học sinh nên uống khoảng {=L} lít nước mỗi ngày. Nếu đã uống {=w} cốc, mỗi cốc 250 mL, thì cần uống thêm bao nhiêu mL nữa?
?: w*250<L*1000
A: =L*1000-w*250||mL
W: L*1000; w*250; L*100-w*25
E: $ {=L*1000}-{=w}\cdot250={=L*1000-w*250}$ mL.

# 12|4|Bài 23.|VD|Mật độ cá thể của quần thể
V: N=50..5000:50; S=[2,5,10,20,50,100]; x=[sếu đầu đỏ||cây thông||voọc chà vá chân nâu||rong biển||ốc bươu vàng]
Q: Một quần thể {=x} có {=N} cá thể phân bố trên diện tích {=S} ha. Mật độ cá thể của quần thể là bao nhiêu cá thể/ha?
A: =N/S||cá thể/ha
W: N*S; S/N; N/S/10
E: $D=\dfrac{N}{S}=\dfrac{ {=N}}{ {=S}}={=N/S}$ cá thể/ha.
I: Quần thể {=x} có {=N} cá thể sống trên diện tích {=S} ha.
S: Mật độ cá thể là {#N/S} cá thể/ha.
S: Nếu diện tích sống giảm một nửa (số cá thể không đổi) thì mật độ là {#2*N/S} cá thể/ha.
S!: Mật độ cá thể ảnh hưởng đến mức độ sử dụng nguồn sống và tỉ lệ sinh sản, tử vong.
S?: Mật độ cá thể của quần thể luôn cố định, không thay đổi theo mùa.

# 11|1|Bài 13.|TH|Cảm ứng ở thực vật|mc
V: x=[thân cây hướng về phía ánh sáng/hướng sáng dương||rễ cây đâm sâu xuống đất/hướng trọng lực dương||tua cuốn của cây mướp quấn vào giàn/hướng tiếp xúc||rễ cây mọc về phía nguồn phân bón/hướng hoá||lá cây trinh nữ cụp lại khi bị chạm/ứng động sức trương||hoa bồ công anh nở lúc sáng, khép lúc tối/ứng động theo ánh sáng||hoa nghệ tây nở khi nhiệt độ tăng/ứng động nhiệt||rễ cây mọc về phía nguồn nước/hướng nước]
Q: Hiện tượng “{=x0}” là kiểu cảm ứng
A: {=x1}
W: @x.1
T: Hiện tượng “{=x0}” là kiểu {=x1}.
E: {=x0}: {=x1}.

# 11|0|Bài 10.|TH|Bài tiết và cân bằng nội môi
I: Xét các nhận định về bài tiết và cân bằng nội môi ở người.
S!: Thận là cơ quan bài tiết chính, lọc máu tạo nước tiểu.
S!: Gan tham gia điều hoà nồng độ glucose trong máu.
S?: Insulin làm tăng nồng độ glucose trong máu.
S!: Insulin làm giảm nồng độ glucose trong máu.
S!: Uống đủ nước giúp hệ bài tiết hoạt động tốt.
S?: Cân bằng nội môi là trạng thái các chỉ số sinh lí thay đổi liên tục không giới hạn.
S!: Hệ đệm trong máu giúp duy trì độ pH ổn định.

# 11|0|Bài 11.|TH|Miễn dịch ở người
I: Xét các nhận định về miễn dịch ở người.
S!: Tiêm vaccine giúp cơ thể tạo miễn dịch chủ động.
S!: Kháng thể do tế bào lympho B tạo ra.
S?: Kháng sinh có tác dụng tiêu diệt virus.
S!: Da và niêm mạc là hàng rào bảo vệ đầu tiên của cơ thể.
S!: HIV tấn công tế bào lympho T hỗ trợ, làm suy giảm miễn dịch.
S?: Miễn dịch không đặc hiệu chỉ có ở người trưởng thành.
S!: Rửa tay thường xuyên giúp phòng tránh nhiều bệnh truyền nhiễm.

# 10|6|Bài 20.|TH|Công nghệ tế bào|mc
V: x=[nuôi cấy mô tế bào thực vật/nhân nhanh giống cây trồng sạch bệnh||cấy truyền phôi/tạo nhiều con vật có kiểu gene giống nhau từ một phôi||nhân bản vô tính (cừu Dolly)/tạo cơ thể mới mang bộ gene của tế bào cho nhân||liệu pháp tế bào gốc/thay thế, sửa chữa mô bị tổn thương||dung hợp tế bào trần/tạo giống lai khác loài ở thực vật]
Q: Ứng dụng chính của kĩ thuật {=x0} là
A: {=x1}
W: @x.1
T: Kĩ thuật {=x0} dùng để {=x1}.
E: {=x0}: {=x1}.

# 12|0|Bài 4.|VD|Hậu quả đột biến điểm đến chuỗi polypeptide
V: n=150..500:3
Q: Một gene mã hoá chuỗi polypeptide gồm {=n} amino acid. Nếu xảy ra đột biến thay thế một cặp nucleotide làm codon mã hoá amino acid thứ 50 trở thành codon kết thúc thì chuỗi polypeptide đột biến có bao nhiêu amino acid?
A: =49
W: n-1; 50; n-50
E: Chuỗi chỉ được dịch mã đến amino acid thứ 49 rồi dừng: 49 amino acid.
Q: Một gene có vùng mã hoá gồm {=3*n+3} nucleotide trên mạch gốc (kể cả codon kết thúc). Số amino acid của chuỗi polypeptide hoàn chỉnh (đã cắt bỏ amino acid mở đầu) là
A: =n-1
W: n; n+1; n-2
E: Số codon mã hoá amino acid: {=n}; sau khi cắt bỏ Met mở đầu: {=n-1}.

# 11|0|Bài 2.|VD|Thoát hơi nước ở lá
V: n=50..400:10; v=[0.5,1,1.5,2,2.5,3]; h=1..12
Q: Một cây có tổng diện tích lá {=n} dm², tốc độ thoát hơi nước trung bình {=v} g/dm²/giờ. Lượng nước cây thoát ra trong {=h} giờ là bao nhiêu gam?
A: =n*v*h||g
W: n*v; n*h; v*h*10
E: $m={=n}\cdot{=v}\cdot{=h}={=n*v*h}$ g.
I: Cây có tổng diện tích lá {=n} dm², tốc độ thoát hơi nước {=v} g/dm²/giờ, xét trong {=h} giờ.
S: Lượng nước thoát ra mỗi giờ là {#n*v} g.
S: Lượng nước thoát ra trong {=h} giờ là {#n*v*h} g.
S!: Thoát hơi nước chủ yếu qua khí khổng.
S?: Thoát hơi nước làm tăng nhiệt độ của lá vào những ngày nắng nóng.

# 12|4|Bài 22.|TH|Đặc trưng quần thể – tỉ lệ giới tính và nhóm tuổi
V: d=50..500:10; c=50..500:10; t=10..40; tr=30..60
Q: Một quần thể có {=d} cá thể đực và {=c} cá thể cái. Tỉ lệ giới tính (đực : cái) của quần thể xấp xỉ bằng (làm tròn hàng phần trăm)
A: =d/c|2
W: c/d; d/(d+c); (d+c)/c
E: Tỉ lệ đực : cái $=\dfrac{ {=d}}{ {=c}}\approx{=d/c|2}$.
I: Quần thể có {=d} cá thể đực và {=c} cá thể cái.
S: Tổng số cá thể của quần thể là {#d+c}.
S: Tỉ lệ cá thể đực trong quần thể là {#d/(d+c)*100|1}%.
S!: Tỉ lệ giới tính có thể thay đổi theo điều kiện môi trường và giai đoạn phát triển.
S?: Tỉ lệ giới tính của mọi quần thể luôn là 1 : 1.

# 10|5|Bài 16.|TH|Chu kì tế bào – thời gian các pha
V: T=[12,16,18,20,24]; p=40..60; q=20..30
?: p+q<90
Q: Một tế bào có chu kì tế bào kéo dài {=T} giờ, trong đó pha G₁ chiếm {=p}%, pha S chiếm {=q}%, còn lại là pha G₂ và kì phân bào (M) chiếm 10%. Thời gian của pha G₂ là bao nhiêu giờ (làm tròn hàng phần mười)?
A: =T*(90-p-q)/100|1|giờ
W: T*(100-p-q)/100; T*(p+q)/100; T*0.1
E: G₂ chiếm $100\%-{=p}\%-{=q}\%-10\%={=90-p-q}\%$: $ {=T}\cdot{=(90-p-q)/100}\approx{=T*(90-p-q)/100|1}$ giờ.
I: Chu kì tế bào kéo dài {=T} giờ: G₁ {=p}%, S {=q}%, G₂ {=90-p-q}%, M 10%.
S: Thời gian pha G₁ là {#T*p/100|1} giờ.
S: Thời gian pha S là {#T*q/100|1} giờ.
S!: DNA nhân đôi ở pha S.
S?: Kì trung gian chiếm thời gian ngắn hơn kì phân bào.

# 12|4|Bài 25.|VD|Sản lượng sinh vật sơ cấp
V: E=[1e6,2e6,5e6,8e6]; h=[0.5,1,2,3]; r=[20,30,40,50]
Q: Một hệ sinh thái nhận được {=E} kcal năng lượng ánh sáng/m²/năm, sinh vật sản xuất sử dụng được {=h}% cho quang hợp. Sản lượng sơ cấp thô là bao nhiêu kcal/m²/năm?
A: =E*h/100||kcal/m²/năm
W: E*h; E/h; E*h/1000
E: $ {=E}\cdot{=h/100}={=E*h/100}$ kcal/m²/năm.
Q: Sản lượng sơ cấp thô của một hệ sinh thái là {=E*h/100} kcal/m²/năm, sinh vật sản xuất tiêu hao {=r}% cho hô hấp. Sản lượng sơ cấp tinh là bao nhiêu kcal/m²/năm?
A: =E*h/100*(1-r/100)||kcal/m²/năm
W: E*h/100*r/100; E*h/100; E*h/100*(1+r/100)
E: Sản lượng tinh = thô − hô hấp $={=E*h/100}\cdot{=1-r/100}={=E*h/100*(1-r/100)}$.

# 10|3|Bài 12.|TH|Truyền tin tế bào
I: Xét các nhận định về truyền tin giữa các tế bào.
S!: Truyền tin tế bào gồm ba giai đoạn: tiếp nhận, truyền tin nội bào và đáp ứng.
S!: Hormone là một loại phân tử tín hiệu.
S?: Mọi phân tử tín hiệu đều đi trực tiếp vào nhân tế bào.
S!: Thụ thể có thể nằm trên màng sinh chất hoặc trong tế bào chất.
S!: Một tín hiệu có thể gây ra nhiều đáp ứng khác nhau ở các loại tế bào khác nhau.
S?: Tế bào trong cơ thể đa bào hoạt động hoàn toàn độc lập, không trao đổi thông tin.
S!: Truyền tin tế bào giúp cơ thể phối hợp hoạt động thống nhất.

# 11|2|Bài 18.|TH|Sinh trưởng và phát triển ở động vật
I: Xét các nhận định về sinh trưởng và phát triển ở động vật.
S!: Ếch phát triển qua biến thái hoàn toàn (nòng nọc → ếch).
S!: Bướm phát triển qua biến thái hoàn toàn: trứng → sâu → nhộng → bướm.
S?: Châu chấu phát triển qua biến thái hoàn toàn có giai đoạn nhộng.
S!: Hormone sinh trưởng (GH) do tuyến yên tiết ra.
S!: Thiếu iodine có thể làm giảm tổng hợp hormone thyroxine.
S?: Người phát triển qua biến thái không hoàn toàn.
S!: Chế độ dinh dưỡng hợp lí và vận động giúp trẻ em sinh trưởng tốt.

# 12|2|Bài 15.|TH|Di truyền học người và y học
I: Xét các nhận định về di truyền học người.
S!: Hội chứng Down liên quan đến thừa một nhiễm sắc thể số 21.
S!: Tư vấn di truyền giúp dự đoán khả năng mắc bệnh di truyền ở đời con.
S?: Bệnh mù màu do gene trên nhiễm sắc thể Y quy định.
S!: Kết hôn gần làm tăng nguy cơ con mắc bệnh di truyền lặn.
S!: Sàng lọc trước sinh giúp phát hiện sớm một số bất thường di truyền.
S?: Mọi bệnh di truyền đều chữa khỏi hoàn toàn bằng kháng sinh.
S!: Luật Hôn nhân và gia đình cấm kết hôn giữa những người có họ trong phạm vi ba đời.

# 10|3|Bài 30.|VD|Nguyên phân – số NST môi trường cung cấp
V: x=[ruồi giấm/8||đậu Hà Lan/14||lúa/24||ngô/20||cà chua/24||người/46]; k=3..6
Q: Một tế bào sinh dưỡng của {=x0} ($2n={=x1}$) nguyên phân liên tiếp {=k} lần. Số NST đơn môi trường nội bào cung cấp cho quá trình này là
A: =x1*(2**k-1)
W: x1*2**k; x1*(2**k-2); x1*k
E: Số tế bào con: $2^{ {=k}}={=2**k}$; số NST môi trường cung cấp: $2n(2^k-1)={=x1}\cdot{=2**k-1}={=x1*(2**k-1)}$.
I: Một tế bào sinh dưỡng của {=x0} ($2n={=x1}$) nguyên phân liên tiếp {=k} lần.
S: Số tế bào con tạo thành là {#2**k}.
S: Mỗi tế bào con có {#x1} NST.
S: Số NST đơn môi trường cung cấp là {#x1*(2**k-1)}.
S!: Nguyên phân giúp duy trì bộ NST đặc trưng của loài qua các thế hệ tế bào.

# 11|1|Bài 30.|VD|Hoạt động của tim – lưu lượng tim
V: nt=[60,65,70,72,75,80,90]; vt=[60,65,70,75,80]
Q: Ở một người trưởng thành lúc nghỉ ngơi, tim đập {=nt} lần/phút, mỗi lần tâm thất trái tống đi {=vt} mL máu. Lưu lượng tim (lượng máu tâm thất trái tống đi trong 1 phút) là bao nhiêu lít (làm tròn hàng phần trăm)?
A: =nt*vt/1000|2|L
W: nt*vt/100; nt*vt*60/1000; (nt+vt)/10
E: Lưu lượng tim $={=nt}\cdot{=vt}={=nt*vt}$ mL $\approx{=nt*vt/1000|2}$ L/phút.
I: Một người trưởng thành lúc nghỉ ngơi có nhịp tim {=nt} lần/phút, mỗi lần tâm thất trái tống đi {=vt} mL máu.
S: Thời gian một chu kì tim khoảng {#60/nt|2} s.
S: Lưu lượng tim khoảng {#nt*vt/1000|2} L/phút.
S!: Tim người có cấu tạo gồm 4 ngăn.
S?: Máu trong động mạch phổi là máu giàu O₂.

# 12|2|Bài 30.|VD|Quần thể cân bằng di truyền
V: p=[0.1,0.2,0.3,0.4,0.6,0.7,0.8,0.9]; n=[1000,2000,5000,10000]
Q: Một quần thể đang ở trạng thái cân bằng di truyền có tần số allele A là {=p}. Tần số kiểu gene Aa trong quần thể là
A: =2*p*(1-p)|2
W: p*(1-p); p*p; (1-p)**2
E: $q=1-{=p}={=1-p|1}$; tần số Aa $=2pq={=2*p*(1-p)|2}$.
Q: Một quần thể có {=n} cá thể đang ở trạng thái cân bằng di truyền, tần số allele A là {=p}. Theo lí thuyết, số cá thể có kiểu gene aa là
A: =n*(1-p)**2|0
W: n*p*p; n*2*p*(1-p); n*(1-p)
E: Tần số aa $=q^2={=(1-p)**2|2}$; số cá thể aa $={=n}\cdot{=(1-p)**2|2}={=n*(1-p)**2|0}$.
I: Một quần thể đang ở trạng thái cân bằng di truyền có tần số allele A là {=p}.
S: Tần số allele a là {#1-p|1}.
S: Tần số kiểu gene AA là {#p*p|2}.
S: Tần số kiểu gene aa là {#(1-p)**2|2}.
S!: Tổng tần số các kiểu gene trong quần thể bằng 1.

# 12|0|Bài 31.|VD|Cấu trúc gene – chiều dài và chu kì xoắn
V: n=600..3000:20
?: n%20==0
Q: Một gene ở sinh vật nhân sơ có tổng số {=n} nucleotide. Chiều dài của gene là bao nhiêu Å?
A: =n/2*3.4||Å
W: n*3.4; n/20*34/2; n/4*3.4
E: $L=\dfrac N2\cdot3{,}4=\dfrac{ {=n}}{2}\cdot3{,}4={=n/2*3.4}$ Å.
Q: Một gene có tổng số {=n} nucleotide. Số chu kì xoắn của gene là
A: =n/20
W: n/10; n/34; n/2
E: Mỗi chu kì xoắn gồm 20 nucleotide: $C=\dfrac{ {=n}}{20}={=n/20}$.
I: Một gene ở sinh vật nhân sơ có tổng số {=n} nucleotide.
S: Chiều dài của gene là {#n/2*3.4} Å.
S: Số chu kì xoắn của gene là {#n/20}.
S: Số liên kết phosphodiester giữa các nucleotide trong gene là {#n-2}.
S!: Hai mạch của gene liên kết với nhau theo nguyên tắc bổ sung.
`,
dia: String.raw`
# 10|0|Bài 2.|TH|Tỉ lệ bản đồ
V: k=[10000,20000,25000,50000,100000,200000,500000,1000000,2000000,6000000]; d=0.5..20:0.5
Q: Trên bản đồ tỉ lệ 1 : {=k}, khoảng cách giữa hai địa điểm đo được {=d} cm. Khoảng cách thực tế là bao nhiêu km?
A: =d*k/100000||km
W: d*k/1000; d*k/10000000; d*k/100
E: $ {=d}$ cm × {=k} = {=d*k} cm = {=d*k/100000} km.
V: L=1..500
Q: Hai thành phố cách nhau {=L} km. Trên bản đồ tỉ lệ 1 : {=k}, khoảng cách giữa chúng là bao nhiêu cm (làm tròn hàng phần trăm)?
A: =L*100000/k|2|cm
W: L*1000/k; L*k/100000; L*100000/k*10
E: {=L} km = {=L*100000} cm; trên bản đồ: $\dfrac{ {=L*100000}}{ {=k}}\approx{=L*100000/k|2}$ cm.
I: Bản đồ có tỉ lệ 1 : {=k}.
S: 1 cm trên bản đồ ứng với {#k/100000} km ngoài thực địa.
S: Đoạn {=d} cm trên bản đồ ứng với {#d*k/100000} km.
S!: Bản đồ tỉ lệ 1 : 10 000 chi tiết hơn bản đồ tỉ lệ 1 : 1 000 000.
S?: Mẫu số tỉ lệ càng lớn thì bản đồ càng chi tiết.

# 10|1|Bài 6.|VD|Giờ địa phương và múi giờ
V: c=[Tô-ki-ô (Nhật Bản)/9||Luân Đôn (Anh)/0||Pa-ri (Pháp)/1||Niu Oóc (Hoa Kỳ)/-5||Mát-xcơ-va (Nga)/3||Xít-ni (Ô-xtrây-li-a)/10||Đu-bai (UAE)/4||Bắc Kinh (Trung Quốc)/8||Niu Đê-li (Ấn Độ)/5.5||Lốt An-giơ-lét (Hoa Kỳ)/-8||Bra-xi-li-a (Bra-xin)/-3]; h=0..23
Q: Khi ở Hà Nội (UTC+7) là {=h} giờ, thì ở {=c0} (UTC{=c1>=0?'+'+c1:c1}, không tính giờ mùa hè) là mấy giờ (theo cách tính 0 – 24 giờ)?
A: =((h+c1-7)%24+24)%24||giờ
W: ((h-c1+7)%24+24)%24; ((h+c1)%24+24)%24; ((h+c1-6)%24+24)%24
E: Chênh lệch {=c1-7} giờ: $ {=h}+({=c1-7})$ → {=((h+c1-7)%24+24)%24} giờ (cùng ngày hoặc khác ngày).
I: Hà Nội ở múi giờ UTC+7; {=c0} ở múi giờ UTC{=c1>=0?'+'+c1:c1}. Ở Hà Nội đang là {=h} giờ.
S: Ở {=c0} lúc đó là {#((h+c1-7)%24+24)%24} giờ.
S: Chênh lệch giờ giữa Hà Nội và {=c0} là {#abs(7-c1)} giờ.
S!: Trái Đất tự quay từ tây sang đông nên phía đông có giờ sớm hơn phía tây.
S?: Toàn bộ lãnh thổ Liên bang Nga chỉ có một múi giờ.

# 10|1|Bài 6.|VD|Góc nhập xạ giữa trưa
V: c=[Hà Nội/21||TP. Hồ Chí Minh/10.8||Huế/16.5||Cần Thơ/10||Đà Nẵng/16||Hải Phòng/20.9||Nha Trang/12.2||Cà Mau/9.2||Lào Cai/22.5||Vinh/18.7||Đà Lạt/11.9||Tô-ki-ô/35.7||Luân Đôn/51.5||Xơ-un/37.6||Băng Cốc/13.8]; d=[xuân phân (21-3)/0||hạ chí (22-6)/23.5||thu phân (23-9)/0||đông chí (22-12)/-23.5]
Q: Góc nhập xạ của tia sáng mặt trời lúc giữa trưa tại {=c0} (vĩ độ {=c1}°B) vào ngày {=d0} là bao nhiêu độ (làm tròn hàng phần mười)?
A: =90-abs(c1-d1)|1|độ
W: 90-c1; 90-abs(c1+d1); c1+abs(d1)
E: $h=90^\circ-|\varphi-\delta|=90^\circ-|{=c1}-({=d1})|={=90-abs(c1-d1)|1}^\circ$.

# 10|3|Bài 10.|VD|Nhiệt độ thay đổi theo độ cao
V: m=[đỉnh Fansipan/3143||Đà Lạt/1500||Sa Pa/1600||đỉnh Everest/8849||núi Phú Sĩ (Nhật Bản)/3776||Bà Nà Hills/1487||đỉnh Bạch Mã/1450||núi Ki-li-man-gia-rô (Tan-da-ni-a)/5895]; t=20..35
Q: Biết trung bình lên cao 100 m nhiệt độ không khí giảm 0,6 °C. Khi ở chân núi (độ cao 0 m) nhiệt độ là {=t} °C thì ở {=m0} (độ cao {=m1} m) nhiệt độ khoảng bao nhiêu °C (làm tròn hàng phần mười)?
A: =t-0.6*m1/100|1|°C
W: t-0.6*m1/1000; t-m1/100; t+0.6*m1/100
E: $t'={=t}-0{,}6\cdot\dfrac{ {=m1}}{100}\approx{=t-0.6*m1/100|1}$ °C.
I: Chân núi (0 m) có nhiệt độ {=t} °C; nhiệt độ giảm 0,6 °C khi lên cao 100 m. Xét {=m0} (độ cao {=m1} m).
S: Nhiệt độ ở {=m0} khoảng {#t-0.6*m1/100|1} °C.
S: Chênh lệch nhiệt độ giữa chân núi và {=m0} là {#0.6*m1/100|1} °C.
S!: Càng lên cao không khí càng loãng nên nhiệt độ càng giảm.
S?: Nhiệt độ không khí tăng dần theo độ cao trong tầng đối lưu.

# 10|3|Bài 11.|VD|Hiệu ứng phơn (gió Tây khô nóng)
V: t=18..30; H=1200..3000:100
Q: Một khối khí ẩm ở chân sườn đón gió (độ cao 0 m) có nhiệt độ {=t} °C, vượt qua dãy núi cao {=H} m (như dãy Trường Sơn với gió Tây khô nóng). Coi sườn đón gió nhiệt độ giảm 0,6 °C/100 m, sườn khuất gió tăng 1 °C/100 m. Nhiệt độ khối khí khi xuống tới chân sườn khuất gió là bao nhiêu °C?
A: =t-0.6*H/100+H/100||°C
W: t; t+0.6*H/100; t-0.6*H/100
E: Đỉnh núi: $ {=t}-0{,}6\cdot{=H/100}={=t-0.6*H/100}$ °C; chân sườn khuất gió: $ {=t-0.6*H/100}+{=H/100}={=t-0.6*H/100+H/100}$ °C.
I: Khối khí ẩm ở chân sườn đón gió có nhiệt độ {=t} °C, vượt dãy núi cao {=H} m (sườn đón gió giảm 0,6 °C/100 m; sườn khuất gió tăng 1 °C/100 m).
S: Nhiệt độ khối khí ở đỉnh núi là {#t-0.6*H/100} °C.
S: Nhiệt độ ở chân sườn khuất gió là {#t-0.6*H/100+H/100} °C.
S: Chênh lệch nhiệt độ giữa hai chân sườn là {#0.4*H/100} °C.
S!: Sườn khuất gió có không khí khô và nóng hơn sườn đón gió.

# 10|4|Bài 13.|TH|Lưu lượng các dòng sông lớn
V: r=[sông Mê Công/15000||sông Hồng/2640||sông A-ma-dôn/209000||sông Nin/2830||sông Đồng Nai/980||sông Trường Giang/30000||sông Mi-xi-xi-pi/16800]; k=0.8..1.2:0.01; Q=round(r1*k)
Q: Lưu lượng nước trung bình của {=r0} khoảng {=Q} m³/s (số liệu ước tính). Tổng lượng nước chảy qua trong một năm (365 ngày) khoảng bao nhiêu km³ (làm tròn hàng đơn vị)?
A: =Q*365*24*3600/1e9|0|km³
W: Q*365*24*60/1e9; Q*365*24*3600/1e6; Q*24*3600/1e9
E: $V={=Q}\cdot365\cdot24\cdot3600$ m³ $\approx{=Q*365*24*3600/1e9|0}$ km³.

# 10|2|Bài 7.|TH|Tốc độ di chuyển mảng kiến tạo
V: v=1..15:0.5; t=[1000,2000,5000,10000,20000,50000,100000,500000,1000000,10000000]
Q: Một mảng kiến tạo dịch chuyển trung bình {=v} cm/năm. Sau {=t} năm mảng dịch chuyển được bao nhiêu km?
A: =v*t/100000||km
W: v*t/1000; v*t/100; v*t
E: $ {=v}\cdot{=t}={=v*t}$ cm $={=v*t/100000}$ km.

# 10|7|Bài 20.|TH|Mật độ dân số các quốc gia
V: c=[Việt Nam/100.3/331||Nhật Bản/124/378||Băng-la-đét/173/148||Ô-xtrây-li-a/26.6/7692||Ca-na-đa/40/9985||Xin-ga-po/5.9/0.734||Ai Cập/112/1001||Bra-xin/216/8516||Ấn Độ/1430/3287||Hà Lan/17.9/41.5]; k=0.95..1.05:0.01; P=r(c1*k,1)
Q: Một năm gần đây, {=c0} có khoảng {=P} triệu dân, diện tích khoảng {=c2} nghìn km² (số liệu làm tròn). Mật độ dân số là bao nhiêu người/km² (làm tròn hàng đơn vị)?
A: =P*1e6/(c2*1000)|0|người/km²
W: P*1e6/c2; P/c2; P*1e6/(c2*1000)/10
E: $D=\dfrac{ {=P}\cdot10^6}{ {=c2}\cdot10^3}\approx{=P*1e6/(c2*1000)|0}$ người/km².

# 10|7|Bài 20.|TH|Gia tăng dân số tự nhiên
V: b=8..30; d=5..12
?: b>d
Q: Một quốc gia có tỉ suất sinh thô {=b}‰ và tỉ suất tử thô {=d}‰. Tỉ suất gia tăng dân số tự nhiên là bao nhiêu %?
A: =(b-d)/10||%
W: b-d; (b+d)/10; (b-d)/100
E: $T_g=\dfrac{ {=b}-{=d}}{10}={=(b-d)/10}$%.
V: P=[20,50,100,150,200]
Q: Một quốc gia có {=P} triệu dân, tỉ suất sinh thô {=b}‰, tỉ suất tử thô {=d}‰. Mỗi năm dân số tăng tự nhiên khoảng bao nhiêu nghìn người?
A: =P*1000*(b-d)/1000||nghìn người
W: P*(b-d); P*1000*(b+d)/1000; P*(b-d)/10
E: $ {=P}$ triệu × {=(b-d)/10}% $={=P*(b-d)}$ nghìn người.
I: Quốc gia có tỉ suất sinh thô {=b}‰ và tỉ suất tử thô {=d}‰.
S: Tỉ suất gia tăng dân số tự nhiên là {#(b-d)/10}%.
S!: Tỉ suất gia tăng tự nhiên bằng hiệu số giữa tỉ suất sinh thô và tỉ suất tử thô.
S: Tỉ suất sinh thô gấp {#b/d|2} lần tỉ suất tử thô.
S?: Gia tăng dân số thực tế chỉ phụ thuộc vào gia tăng tự nhiên.

# 10|7|Bài 21.|TH|Tỉ lệ dân thành thị
V: t=50..120; u=15..60
?: u<t
Q: Một quốc gia có {=t} triệu dân, trong đó {=u} triệu người sống ở đô thị. Tỉ lệ dân thành thị là bao nhiêu % (làm tròn hàng phần mười)?
A: =u/t*100|1|%
W: (t-u)/t*100; u/(t-u)*100; t/u*10
E: $\dfrac{ {=u}}{ {=t}}\cdot100\%\approx{=u/t*100|1}$%.

# 10|8|Bài 22.|VD|Cơ cấu kinh tế theo ngành
V: a=5..30; b=20..45; c=30..60; n=[quốc gia A||quốc gia B||quốc gia C||quốc gia D||quốc gia E]; k=0..2
F: @bieudo data={=a}|{=b}|{=c}; nhan=Nông – lâm – thuỷ sản|Công nghiệp – xây dựng|Dịch vụ; donvi=tỉ USD
Q: Biểu đồ thể hiện giá trị GDP theo khu vực kinh tế của {=n} (số liệu giả định). Tỉ trọng của khu vực {=['nông – lâm – thuỷ sản','công nghiệp – xây dựng','dịch vụ'][k]} trong GDP là bao nhiêu % (làm tròn hàng phần mười)?
A: =[a,b,c][k]/(a+b+c)*100|1|%
W: [a,b,c][k]/(a+b+c)*10; (a+b+c)/[a,b,c][k]; [a,b,c][(k+1)%3]/(a+b+c)*100
E: Tỉ trọng $=\dfrac{ {=[a,b,c][k]}}{ {=a+b+c}}\cdot100\%\approx{=[a,b,c][k]/(a+b+c)*100|1}$%.
I: Giá trị GDP (giả định) của {=n}: nông – lâm – thuỷ sản {=a}, công nghiệp – xây dựng {=b}, dịch vụ {=c} (tỉ USD).
S: Tổng GDP là {#a+b+c} tỉ USD.
S: Tỉ trọng khu vực dịch vụ là {#c/(a+b+c)*100|1}%.
S: Tỉ trọng khu vực nông – lâm – thuỷ sản là {#a/(a+b+c)*100|1}%.
S!: Biểu đồ tròn thích hợp để thể hiện cơ cấu kinh tế của một năm.

# 11|0|Bài 3.|TH|Cán cân thương mại
V: c=[quốc gia A||quốc gia B||quốc gia C||quốc gia D||quốc gia E||quốc gia M||quốc gia N||quốc gia P]; x=200..3500:50; m=200..3500:50
Q: Năm nọ, tổng giá trị xuất khẩu hàng hoá và dịch vụ của {=c} là {=x} tỉ USD, nhập khẩu là {=m} tỉ USD (số liệu giả định). Cán cân xuất nhập khẩu là bao nhiêu tỉ USD?
A: =x-m||tỉ USD
W: x+m; m-x; (x-m)/2
E: Cán cân = xuất khẩu − nhập khẩu $={=x}-{=m}={=x-m}$ tỉ USD.
Q: Năm nọ, {=c} xuất khẩu {=x} tỉ USD và nhập khẩu {=m} tỉ USD (số liệu giả định). Tỉ lệ xuất khẩu so với nhập khẩu là bao nhiêu % (làm tròn hàng phần mười)?
A: =x/m*100|1|%
W: m/x*100; (x-m)/m*100; x/(x+m)*100
E: $\dfrac{ {=x}}{ {=m}}\cdot100\%\approx{=x/m*100|1}$%.
I: {=c} xuất khẩu {=x} tỉ USD, nhập khẩu {=m} tỉ USD (giả định).
S: Tổng kim ngạch xuất nhập khẩu là {#x+m} tỉ USD.
S: Cán cân xuất nhập khẩu là {#x-m} tỉ USD.
S!: {=x>=m?'Quốc gia này xuất siêu':'Quốc gia này nhập siêu'}.
S: Tỉ trọng xuất khẩu trong tổng kim ngạch là {#x/(x+m)*100|1}%.

# 11|0|Bài 2.|TH|Già hoá dân số
V: c=[Nhật Bản/124/36||Đức/84/19||I-ta-li-a/59/14||Hàn Quốc/52/9.5||Việt Nam/100/9||Pháp/68/14.5||Trung Quốc/1410/210]; k=0.9..1.1:0.01; o=r(c2*k,1)
Q: Giả sử {=c0} có khoảng {=c1} triệu dân, trong đó khoảng {=o} triệu người từ 65 tuổi trở lên (số liệu làm tròn). Tỉ lệ người từ 65 tuổi trở lên là bao nhiêu % (làm tròn hàng phần mười)?
A: =o/c1*100|1|%
W: c1/o; o/c1*10; (c1-o)/c1*100
E: $\dfrac{ {=o}}{ {=c1}}\cdot100\%\approx{=o/c1*100|1}$%.

# 11|0|Bài 1.|VD|Tốc độ tăng trưởng GDP qua biểu đồ
V: c=[quốc gia A||quốc gia B||quốc gia C||quốc gia D||quốc gia E||quốc gia M]; a=200..500:5; g1=2..8; g2=2..8; g3=-3..8; b=round(a*(1+g1/100)); cc=round(b*(1+g2/100)); d=round(cc*(1+g3/100))
F: @bieudo data={=a}|{=b}|{=cc}|{=d}; nhan=2020|2021|2022|2023; donvi=tỉ USD
Q: Biểu đồ thể hiện GDP của {=c} giai đoạn 2020 – 2023 (số liệu giả định). Tốc độ tăng trưởng GDP năm 2023 so với năm 2020 (lấy năm 2020 = 100%) là bao nhiêu % (làm tròn hàng phần mười)?
A: =d/a*100|1|%
W: (d-a)/a*100; a/d*100; d/a*10
E: $\dfrac{ {=d}}{ {=a}}\cdot100\%\approx{=d/a*100|1}$%.
I: GDP (giả định) của {=c}: 2020: {=a}; 2021: {=b}; 2022: {=cc}; 2023: {=d} (tỉ USD).
S: GDP năm 2021 tăng {#(b-a)/a*100|1}% so với năm 2020.
S: GDP trung bình giai đoạn 2020 – 2023 là {#(a+b+cc+d)/4|1} tỉ USD.
S: GDP năm 2023 gấp {#d/a|2} lần năm 2020.
S!: Biểu đồ đường thích hợp để thể hiện tốc độ tăng trưởng qua các năm.

# 11|3|Bài 11.|TH|Xuất khẩu ASEAN – tỉ trọng
V: a=50..300:5; b=50..300:5; c=50..300:5; d=50..300:5; k=0..3
F: @bieudo data={=a}|{=b}|{=c}|{=d}; nhan=Xin-ga-po|Thái Lan|Việt Nam|Ma-lai-xi-a; donvi=tỉ USD
Q: Biểu đồ thể hiện giá trị xuất khẩu hàng hoá của một số nước ASEAN (số liệu giả định). Giá trị xuất khẩu của {=['Xin-ga-po','Thái Lan','Việt Nam','Ma-lai-xi-a'][k]} chiếm bao nhiêu % tổng giá trị của 4 nước (làm tròn hàng phần mười)?
A: =[a,b,c,d][k]/(a+b+c+d)*100|1|%
W: [a,b,c,d][k]/(a+b+c+d)*10; [a,b,c,d][(k+1)%4]/(a+b+c+d)*100; 25
E: $\dfrac{ {=[a,b,c,d][k]}}{ {=a+b+c+d}}\cdot100\%\approx{=[a,b,c,d][k]/(a+b+c+d)*100|1}$%.

# 11|7|Bài 21.|TH|Kinh tế Nhật Bản – GDP bình quân
V: g=4000..5000:50; p=122..126:0.5
Q: Giả sử GDP của Nhật Bản là {=g} tỉ USD, dân số {=p} triệu người. GDP bình quân đầu người là bao nhiêu USD/người (làm tròn hàng đơn vị)?
A: =g*1e9/(p*1e6)|0|USD/người
W: g/p; g*1e9/p; g*1e6/(p*1e6)
E: $\dfrac{ {=g}\cdot10^9}{ {=p}\cdot10^6}\approx{=g*1e9/(p*1e6)|0}$ USD/người.

# 12|0|Bài 4.|TH|Độ che phủ rừng
V: f=10..16:0.01
Q: Diện tích rừng của Việt Nam khoảng {=f} triệu ha, diện tích tự nhiên khoảng 33,1 triệu ha. Tỉ lệ che phủ rừng là bao nhiêu % (làm tròn hàng phần mười)?
A: =f/33.1*100|1|%
W: f/331*100; 33.1/f*10; (33.1-f)/33.1*100
E: $\dfrac{ {=f}}{33{,}1}\cdot100\%\approx{=f/33.1*100|1}$%.
I: Việt Nam có khoảng {=f} triệu ha rừng trên tổng diện tích tự nhiên khoảng 33,1 triệu ha.
S: Tỉ lệ che phủ rừng khoảng {#f/33.1*100|1}%.
S!: Rừng có vai trò điều hoà khí hậu, chống xói mòn đất.
S?: Rừng ngập mặn ở Việt Nam phân bố chủ yếu ở vùng núi cao.
S!: Việt Nam có rừng ngập mặn lớn ở Cà Mau và Cần Giờ.

# 12|1|Bài 6.|VD|Dân số và tốc độ tăng dân số trung bình
V: P=78..96; n=[5,6,8,10,12,15]; g=[0.8,0.9,1,1.1,1.2,1.3,1.4,1.5]; P1=r(P*(1+g/100)**n,1)
Q: Dân số Việt Nam tăng từ {=P} triệu người lên {=P1} triệu người sau {=n} năm (số liệu giả định). Tốc độ tăng dân số trung bình năm là bao nhiêu % (làm tròn hàng phần trăm)?
A: =((P1/P)**(1/n)-1)*100|2|%
W: (P1-P)/P/n*100+0.05; (P1-P)/P*100; (P1/P)*10
E: $r=\left(\dfrac{ {=P1}}{ {=P}}\right)^{1/{=n}}-1\approx{=((P1/P)**(1/n)-1)*100|2}$%.

# 12|2|Bài 11.|TH|Năng suất lúa các vùng
V: rg=[Đồng bằng sông Cửu Long/3800/23.8||Đồng bằng sông Hồng/970/5.9||cả nước/7100/43.5]; k=0.9..1.1:0.005; S=round(rg1*k); m=r(rg2*(0.95+(k-0.9)/2),1)
Q: Năm nọ, {=rg0} có diện tích lúa khoảng {=S} nghìn ha, sản lượng khoảng {=m} triệu tấn (số liệu giả định). Năng suất lúa trung bình là bao nhiêu tạ/ha (làm tròn hàng phần mười)?
A: =m*1e7/(S*1000)|1|tạ/ha
W: m/S*100; m*1e6/(S*1000); S/m
E: $\dfrac{ {=m}\cdot10^7\text{ tạ}}{ {=S}\cdot10^3\text{ ha}}\approx{=m*1e7/(S*1000)|1}$ tạ/ha.

# 12|2|Bài 17.|TH|Doanh thu du lịch quốc tế
V: k=8..20:0.5; s=500..1500:50
Q: Năm nọ, Việt Nam đón {=k} triệu lượt khách quốc tế, chi tiêu bình quân {=s} USD/lượt (số liệu giả định). Doanh thu từ khách quốc tế là bao nhiêu tỉ USD (làm tròn hàng phần mười)?
A: =k*s/1000|1|tỉ USD
W: k*s/100; k*s; k*s/10000
E: $ {=k}\cdot10^6\cdot{=s}\approx{=k*s/1000|1}\cdot10^9$ USD.
I: Việt Nam đón {=k} triệu lượt khách quốc tế, chi tiêu bình quân {=s} USD/lượt (giả định).
S: Doanh thu từ khách quốc tế khoảng {#k*s/1000|1} tỉ USD.
S: Nếu số khách tăng 10% (chi tiêu không đổi) thì doanh thu khoảng {#k*1.1*s/1000|1} tỉ USD.
S!: Vịnh Hạ Long và Phong Nha – Kẻ Bàng là các di sản thiên nhiên thế giới của Việt Nam.
S?: Du lịch không có vai trò gì đối với giải quyết việc làm.

# 12|2|Bài 14.|TH|Điện năng bình quân đầu người
V: E=200..320:5; P=97..103
Q: Sản lượng điện của Việt Nam khoảng {=E} tỉ kWh, dân số khoảng {=P} triệu người (số liệu giả định). Sản lượng điện bình quân đầu người là bao nhiêu kWh/người (làm tròn hàng đơn vị)?
A: =E*1e9/(P*1e6)|0|kWh/người
W: E/P; E*1e9/P; E*1e6/(P*1e6)
E: $\dfrac{ {=E}\cdot10^9}{ {=P}\cdot10^6}\approx{=E*1e9/(P*1e6)|0}$ kWh/người.

# 12|3|Bài 20.|TH|GRDP bình quân đầu người các vùng
V: v=[A||B||C||D||E||M||N]; g=100..2500:50; p=5..23:0.5
Q: Giả sử vùng {=v} có tổng GRDP {=g} nghìn tỉ đồng và dân số {=p} triệu người. GRDP bình quân đầu người là bao nhiêu triệu đồng/người (làm tròn hàng phần mười)?
A: =g/p|1|triệu đồng/người
W: g/p*10; p/g*1000; g*p/100
E: $\dfrac{ {=g}\cdot10^{12}}{ {=p}\cdot10^6}=\dfrac{ {=g}}{ {=p}}\cdot10^6$ đồng $\approx{=g/p|1}$ triệu đồng/người.

# 12|2|Bài 18.|TH|Tăng trưởng xuất khẩu
V: a=200..400:5; g=3..20
Q: Giá trị xuất khẩu của Việt Nam năm trước là {=a} tỉ USD, năm sau tăng {=g}% (số liệu giả định). Giá trị xuất khẩu năm sau là bao nhiêu tỉ USD (làm tròn hàng phần mười)?
A: =a*(1+g/100)|1|tỉ USD
W: a*g/100; a+g; a*(1-g/100)
E: $ {=a}\cdot(1+{=g/100})\approx{=a*(1+g/100)|1}$ tỉ USD.

# 12|0|Bài 2.|TH|Vị trí địa lí và lãnh thổ Việt Nam
I: Xét các nhận định về vị trí địa lí và phạm vi lãnh thổ Việt Nam.
S!: Việt Nam nằm hoàn toàn trong vùng nội chí tuyến bán cầu Bắc.
S!: Việt Nam nằm ở rìa phía đông của bán đảo Đông Dương.
S?: Việt Nam nằm ở múi giờ số 8.
S!: Phần lớn lãnh thổ Việt Nam nằm trong múi giờ số 7.
S!: Đường bờ biển Việt Nam dài khoảng 3 260 km.
S?: Việt Nam không giáp biển.
S!: Hoàng Sa và Trường Sa là hai quần đảo xa bờ của Việt Nam.
S?: Lãnh thổ Việt Nam chỉ gồm vùng đất liền và vùng trời.

# 10|9|Bài 24.|TH|Đặc điểm ngành kinh tế|mc
V: x=[lúa gạo/cây lương thực chính, ưa khí hậu nóng ẩm, đất phù sa||lúa mì/cây lương thực ưa khí hậu ôn đới, cận nhiệt||cà phê/cây công nghiệp nhiệt đới, ưa đất badan||chè/cây công nghiệp ưa khí hậu mát, đất feralit vùng đồi núi||cao su/cây công nghiệp nhiệt đới, ưa đất badan và đất xám||bông/cây công nghiệp ưa khí hậu nóng, cần nhiều ánh sáng]
Q: Đặc điểm sinh thái tiêu biểu của cây {=x0} là
A: {=x1}
W: @x.1
T: Cây {=x0}: {=x1}.
E: {=x0}: {=x1}.

# 12|3|Bài 22.|TH|Thế mạnh các vùng kinh tế|mc
V: x=[Trung du và miền núi Bắc Bộ/thuỷ điện, khai thác khoáng sản, cây chè||Đồng bằng sông Hồng/lúa gạo, công nghiệp và dịch vụ phát triển, mật độ dân số cao||Tây Nguyên/cây công nghiệp lâu năm: cà phê, hồ tiêu, cao su||Đông Nam Bộ/công nghiệp – dịch vụ phát triển nhất, dầu khí||Đồng bằng sông Cửu Long/vựa lúa lớn nhất, thuỷ sản, cây ăn quả||Bắc Trung Bộ/kinh tế biển, rừng, khoáng sản; thường chịu ảnh hưởng của bão]
Q: Thế mạnh nổi bật của vùng {=x0} là
A: {=x1}
W: @x.1
T: Vùng {=x0} có thế mạnh nổi bật: {=x1}.
E: {=x0}: {=x1}.

# 10|3|Bài 9.|VD|Biên độ nhiệt và nhiệt độ trung bình năm
V: c=[A||B||C||D||E||M||N]; tmin=5..26; tmax=27..34
?: tmax>tmin
Q: Trạm khí tượng {=c} có nhiệt độ trung bình tháng thấp nhất {=tmin} °C và tháng cao nhất {=tmax} °C (số liệu giả định). Biên độ nhiệt độ năm là bao nhiêu °C?
A: =tmax-tmin||°C
W: tmax+tmin; (tmax+tmin)/2; tmax
E: Biên độ nhiệt năm = $t_{\max}-t_{\min}={=tmax}-{=tmin}={=tmax-tmin}$ °C.
I: Trạm khí tượng ở {=c}: tháng lạnh nhất {=tmin} °C, tháng nóng nhất {=tmax} °C (giả định).
S: Biên độ nhiệt năm là {#tmax-tmin} °C.
S: Trung bình cộng của tháng nóng nhất và lạnh nhất là {#(tmax+tmin)/2} °C.
S!: Càng xa xích đạo, biên độ nhiệt năm nhìn chung càng lớn.
S?: Biên độ nhiệt năm ở vùng xích đạo lớn hơn ở vùng ôn đới.

# 10|3|Bài 11.|TH|Lượng mưa trung bình
V: a=10..80; b=20..120; c=100..400; d=150..450; e=100..350; f=20..120
F: @bieudo data={=a}|{=b}|{=c}|{=d}|{=e}|{=f}; nhan=T1–2|T3–4|T5–6|T7–8|T9–10|T11–12; donvi=mm
Q: Biểu đồ thể hiện tổng lượng mưa theo từng cặp tháng của một trạm khí tượng (số liệu giả định). Tổng lượng mưa cả năm của trạm là bao nhiêu mm?
A: =a+b+c+d+e+f||mm
W: (a+b+c+d+e+f)/6; a+b+c+d+e; (a+b+c+d+e+f)*2
E: Cộng 6 giá trị: {=a}+{=b}+{=c}+{=d}+{=e}+{=f} = {=a+b+c+d+e+f} mm.
I: Lượng mưa (mm) theo từng cặp tháng của một trạm: {=a}; {=b}; {=c}; {=d}; {=e}; {=f} (giả định).
S: Tổng lượng mưa cả năm là {#a+b+c+d+e+f} mm.
S: Lượng mưa các tháng 5 – 10 chiếm {#(c+d+e)/(a+b+c+d+e+f)*100|1}% tổng lượng mưa năm.
S: Cặp tháng mưa nhiều nhất có lượng mưa {#max(a,b,c,d,e,f)} mm.
S!: Biểu đồ cột thích hợp để thể hiện lượng mưa theo thời gian.

# 10|5|Bài 17.|TH|Các đới khí hậu và thảm thực vật|mc
V: x=[rừng nhiệt đới ẩm/khí hậu xích đạo, nóng ẩm quanh năm||xavan/khí hậu nhiệt đới có mùa khô kéo dài||hoang mạc nhiệt đới/khí hậu khô hạn, lượng mưa rất thấp||rừng lá kim (taiga)/khí hậu ôn đới lạnh||đài nguyên/khí hậu cận cực giá lạnh||rừng lá rộng và rừng hỗn hợp ôn đới/khí hậu ôn đới hải dương, mưa nhiều||thảo nguyên/khí hậu ôn đới lục địa, mưa ít]
Q: Kiểu thảm thực vật {=x0} phát triển trong điều kiện
A: {=x1}
W: @x.1
T: Thảm thực vật {=x0} phát triển trong điều kiện {=x1}.
E: {=x0}: {=x1}.

# 10|9|Bài 30.|TH|Cự li vận chuyển trung bình
V: t=[đường sắt||đường bộ||đường biển||đường hàng không||đường sông]; Q=10..900:10; L=100..90000:100
Q: Năm nọ, ngành vận tải {=t} vận chuyển {=Q} nghìn tấn hàng hoá với khối lượng luân chuyển {=L} triệu tấn.km (số liệu giả định). Cự li vận chuyển trung bình là bao nhiêu km (làm tròn hàng phần mười)?
A: =L*1e6/(Q*1000)|1|km
W: L/Q; Q*1000/(L*1e6)*1e6; L*1e6/Q
E: Cự li TB = khối lượng luân chuyển : khối lượng vận chuyển $=\dfrac{ {=L}\cdot10^6}{ {=Q}\cdot10^3}\approx{=L*1e6/(Q*1000)|1}$ km.

# 10|9|Bài 34.|TH|Giá trị sản xuất và tốc độ tăng
V: a=100..900:10; b=100..900:10
Q: Giá trị sản xuất công nghiệp của một tỉnh năm 2020 là {=a} nghìn tỉ đồng, năm 2023 là {=b} nghìn tỉ đồng (giả định). Giá trị năm 2023 tăng (hoặc giảm) bao nhiêu % so với năm 2020 (làm tròn hàng phần mười)?
A: =(b-a)/a*100|1|%
W: (b-a)/b*100; b/a*100; (a-b)/a*100
E: $\dfrac{ {=b}-{=a}}{ {=a}}\cdot100\%\approx{=(b-a)/a*100|1}$%.

# 11|5|Bài 15.|TH|Hoa Kỳ – sản lượng nông sản
V: x=[ngô/380||đậu tương/115||lúa mì/50||bông/3]; k=0.85..1.15:0.01; m=r(x1*k,1); p=[330,333,335,340]
Q: Năm nọ Hoa Kỳ sản xuất khoảng {=m} triệu tấn {=x0}, dân số khoảng {=p} triệu người (giả định). Sản lượng {=x0} bình quân đầu người là bao nhiêu kg/người (làm tròn hàng đơn vị)?
A: =m*1e9/(p*1e6)|0|kg/người
W: m/p; m*1e6/(p*1e6); m*1e9/p
E: $\dfrac{ {=m}\cdot10^9\text{ kg}}{ {=p}\cdot10^6\text{ người}}\approx{=m*1e9/(p*1e6)|0}$ kg/người.

# 11|6|Bài 18.|TH|Liên bang Nga – mật độ dân số|mc
V: P=140..150:0.1; S=17.1
Q: Liên bang Nga có diện tích khoảng 17,1 triệu km², dân số khoảng {=P} triệu người. Mật độ dân số trung bình khoảng
A: =P/S|1| người/km²
W: P*S; S/P*100; P/S*10
E: $\dfrac{ {=P}}{17{,}1}\approx{=P/S|1}$ người/km² – mật độ rất thấp, dân cư tập trung ở phía tây.

# 11|8|Bài 23.|TH|Trung Quốc – dân số và sản lượng lương thực
V: P=1400..1420:2; L=630..700:5
Q: Trung Quốc có khoảng {=P} triệu dân, sản lượng lương thực khoảng {=L} triệu tấn (giả định). Bình quân lương thực đầu người là bao nhiêu kg/người (làm tròn hàng đơn vị)?
A: =L*1e9/(P*1e6)|0|kg/người
W: L/P*100; L*1e6/(P*1e6); P/L*100
E: $\dfrac{ {=L}\cdot10^9}{ {=P}\cdot10^6}\approx{=L*1e9/(P*1e6)|0}$ kg/người.
I: Trung Quốc có khoảng {=P} triệu dân, sản lượng lương thực khoảng {=L} triệu tấn (giả định).
S: Bình quân lương thực đầu người khoảng {#L*1e9/(P*1e6)|0} kg/người.
S!: Trung Quốc là một trong những nước có dân số đông nhất thế giới.
S!: Đồng bằng Hoa Bắc, Hoa Trung, Hoa Nam là các vùng nông nghiệp trù phú của Trung Quốc.
S?: Miền Tây Trung Quốc có mật độ dân số cao hơn miền Đông.

# 11|9|Bài 26.|TH|Ô-xtrây-li-a – mật độ dân số và đô thị hoá
V: P=25..27.5:0.1; u=84..88
Q: Ô-xtrây-li-a có diện tích khoảng 7,69 triệu km², dân số khoảng {=P} triệu người, tỉ lệ dân thành thị khoảng {=u}%. Số dân thành thị khoảng bao nhiêu triệu người (làm tròn hàng phần mười)?
A: =P*u/100|1|triệu người
W: P*(100-u)/100; P/u*100; P*u/10
E: $ {=P}\cdot{=u/100}\approx{=P*u/100|1}$ triệu người.
I: Ô-xtrây-li-a có diện tích khoảng 7,69 triệu km², dân số khoảng {=P} triệu người, tỉ lệ dân thành thị {=u}%.
S: Mật độ dân số trung bình khoảng {#P/7.69|1} người/km².
S: Số dân thành thị khoảng {#P*u/100|1} triệu người.
S!: Dân cư Ô-xtrây-li-a tập trung chủ yếu ở dải ven biển phía đông và đông nam.
S?: Phần lớn diện tích nội địa Ô-xtrây-li-a là đồng bằng màu mỡ, mưa nhiều.

# 11|2|Bài 8.|TH|Liên minh châu Âu (EU)
I: Xét các nhận định về Liên minh châu Âu (EU).
S!: EU ra đời năm 1993 trên cơ sở Hiệp ước Ma-xtrích.
S!: Đồng tiền chung euro được nhiều nước thành viên EU sử dụng.
S?: Tất cả các nước châu Âu đều là thành viên EU.
S!: Năm 2020, Vương quốc Anh chính thức rời khỏi EU.
S!: Việt Nam và EU đã kí Hiệp định Thương mại tự do (EVFTA).
S?: EU là một liên minh quân sự giống NATO.
S!: Thị trường chung châu Âu cho phép tự do lưu thông hàng hoá, dịch vụ, vốn và con người.
S?: Trụ sở chính của EU đặt tại Luân Đôn.

# 11|3|Bài 10.|TH|Khu vực Đông Nam Á
I: Xét các nhận định về tự nhiên và dân cư khu vực Đông Nam Á.
S!: Đông Nam Á gồm hai bộ phận: Đông Nam Á lục địa và Đông Nam Á hải đảo.
S!: Phần lớn Đông Nam Á có khí hậu nhiệt đới gió mùa và xích đạo.
S?: Đông Nam Á có khí hậu ôn đới lục địa khô hạn.
S!: In-đô-nê-xi-a là quốc gia quần đảo lớn nhất thế giới.
S!: Đông Nam Á nằm trong vành đai lửa Thái Bình Dương nên có nhiều núi lửa, động đất.
S?: Đông Nam Á có dân số thưa thớt, nguồn lao động hạn chế.
S!: Sông Mê Công chảy qua nhiều quốc gia Đông Nam Á lục địa.
S?: Lào là quốc gia có đường bờ biển dài nhất Đông Nam Á.

# 12|2|Bài 10.|TH|Nông nghiệp Việt Nam
I: Xét các nhận định về nông nghiệp Việt Nam.
S!: Đồng bằng sông Cửu Long là vùng sản xuất lúa gạo lớn nhất cả nước.
S!: Tây Nguyên là vùng trồng cà phê lớn nhất cả nước.
S?: Chè được trồng chủ yếu ở Đồng bằng sông Cửu Long.
S!: Việt Nam là một trong những nước xuất khẩu gạo hàng đầu thế giới.
S!: Nuôi trồng thuỷ sản phát triển mạnh ở Đồng bằng sông Cửu Long.
S?: Nông nghiệp Việt Nam không chịu ảnh hưởng của biến đổi khí hậu.
S!: Xâm nhập mặn là thách thức lớn đối với sản xuất nông nghiệp ở Đồng bằng sông Cửu Long.

# 12|1|Bài 8.|TH|Lao động và việc làm|mc
V: L=50..54:0.5; u=1.5..3:0.1
Q: Năm nọ Việt Nam có khoảng {=L} triệu người trong lực lượng lao động, trong đó khoảng {=u}% thất nghiệp (giả định). Số người thất nghiệp khoảng
A: =L*u/100*1000|0| nghìn người
W: L*u*1000; L*u/100; L*(100-u)/100*1000
E: $ {=L}\cdot10^6\cdot{=u/100}\approx{=L*u/100*1000|0}$ nghìn người.

# 10|8|Bài 23.|TH|Cơ cấu lao động theo ngành
V: a=10..60; b=15..40; c=20..55; n=[quốc gia A||quốc gia B||quốc gia C||quốc gia D||quốc gia E]
Q: Giả sử lao động của {=n} gồm {=a} triệu người trong nông – lâm – ngư nghiệp, {=b} triệu người trong công nghiệp – xây dựng và {=c} triệu người trong dịch vụ. Tỉ trọng lao động khu vực dịch vụ là bao nhiêu % (làm tròn hàng phần mười)?
A: =c/(a+b+c)*100|1|%
W: c/(a+b)*100; (a+b)/(a+b+c)*100; c/(a+b+c)*10
E: $\dfrac{ {=c}}{ {=a+b+c}}\cdot100\%\approx{=c/(a+b+c)*100|1}$%.
Q: Giả sử lao động của {=n} gồm {=a} triệu người (nông – lâm – ngư), {=b} triệu (công nghiệp – xây dựng), {=c} triệu (dịch vụ). Tỉ trọng lao động nông – lâm – ngư nghiệp là bao nhiêu % (làm tròn hàng phần mười)?
A: =a/(a+b+c)*100|1|%
W: a/(b+c)*100; (b+c)/(a+b+c)*100; a/(a+b+c)*10
E: $\dfrac{ {=a}}{ {=a+b+c}}\cdot100\%\approx{=a/(a+b+c)*100|1}$%.
I: Lao động (giả định) của {=n}: nông – lâm – ngư {=a} triệu, công nghiệp – xây dựng {=b} triệu, dịch vụ {=c} triệu người.
S: Tổng số lao động là {#a+b+c} triệu người.
S: Tỉ trọng lao động khu vực dịch vụ là {#c/(a+b+c)*100|1}%.
S: Tỉ trọng lao động công nghiệp – xây dựng là {#b/(a+b+c)*100|1}%.
S!: Chuyển dịch cơ cấu lao động theo hướng giảm tỉ trọng nông nghiệp là xu hướng của công nghiệp hoá.

# 12|2|Bài 11.|TH|Sản lượng thuỷ sản
V: k=6..10:0.1; n=3..6:0.1
Q: Năm nọ, tổng sản lượng thuỷ sản của Việt Nam khoảng {=k} triệu tấn, trong đó nuôi trồng khoảng {=n} triệu tấn (giả định). Tỉ trọng sản lượng nuôi trồng là bao nhiêu % (làm tròn hàng phần mười)?
?: n<k
A: =n/k*100|1|%
W: (k-n)/k*100; n/(k-n)*100; n/k*10
E: $\dfrac{ {=n}}{ {=k}}\cdot100\%\approx{=n/k*100|1}$%.
I: Tổng sản lượng thuỷ sản khoảng {=k} triệu tấn, nuôi trồng khoảng {=n} triệu tấn (giả định).
S: Sản lượng khai thác khoảng {#r(k-n,1)} triệu tấn.
S: Tỉ trọng nuôi trồng khoảng {#n/k*100|1}%.
S!: Đồng bằng sông Cửu Long là vùng nuôi trồng thuỷ sản lớn nhất cả nước.
S?: Việt Nam không có điều kiện để phát triển khai thác thuỷ sản xa bờ.

# 12|0|Bài 3.|TH|Khí hậu nhiệt đới ẩm gió mùa
I: Xét các nhận định về khí hậu Việt Nam.
S!: Khí hậu Việt Nam mang tính chất nhiệt đới ẩm gió mùa.
S!: Miền Bắc có mùa đông lạnh do ảnh hưởng của gió mùa Đông Bắc.
S?: Gió mùa Đông Bắc hoạt động mạnh ở miền Nam vào mùa đông.
S!: Lượng mưa trung bình năm ở Việt Nam lớn, phần lớn từ 1 500 đến 2 000 mm.
S!: Miền Trung chịu ảnh hưởng mạnh của bão vào khoảng tháng 9 – 11.
S?: Việt Nam có khí hậu hoang mạc khô hạn quanh năm.
S!: Biến đổi khí hậu làm gia tăng các hiện tượng thời tiết cực đoan.
S!: Nam Bộ có hai mùa mưa và khô rõ rệt.

# 12|3|Bài 25.|TH|Phát triển kinh tế biển
I: Xét các nhận định về phát triển tổng hợp kinh tế biển ở Việt Nam.
S!: Kinh tế biển gồm khai thác tài nguyên sinh vật biển, khoáng sản, du lịch biển và giao thông vận tải biển.
S!: Dầu khí được khai thác chủ yếu ở thềm lục địa phía Nam.
S?: Việt Nam không có cảng biển nước sâu.
S!: Nghề làm muối phát triển ở Duyên hải Nam Trung Bộ.
S!: Bảo vệ môi trường biển là yêu cầu cấp thiết trong phát triển kinh tế biển.
S?: Du lịch biển chỉ phát triển được ở miền Bắc.
S!: Phát triển kinh tế biển gắn với bảo vệ chủ quyền biển đảo.

# 11|1|Bài 6.|TH|Khu vực Mỹ La-tinh
I: Xét các nhận định về khu vực Mỹ La-tinh.
S!: Sông A-ma-dôn có lưu lượng nước lớn nhất thế giới.
S!: Rừng A-ma-dôn được ví là “lá phổi xanh” của Trái Đất.
S?: Mỹ La-tinh có tỉ lệ dân thành thị rất thấp.
S!: Bra-xin là quốc gia có diện tích lớn nhất Mỹ La-tinh.
S!: Dãy An-đét chạy dọc phía tây khu vực Nam Mỹ.
S?: Ngôn ngữ chính ở Bra-xin là tiếng Tây Ban Nha.
S!: Ngôn ngữ chính ở Bra-xin là tiếng Bồ Đào Nha.

# 10|6|Bài 18.|TH|Quy luật địa lí|mc
V: x=[thay đổi các đới khí hậu từ xích đạo về hai cực/quy luật địa đới||sự phân bố các vành đai thực vật theo độ cao trên núi/quy luật đai cao||thay đổi thảm thực vật từ ven biển vào sâu trong lục địa/quy luật địa ô||phá rừng đầu nguồn làm tăng lũ lụt ở hạ lưu/quy luật thống nhất và hoàn chỉnh của vỏ địa lí||sự phân bố các vòng đai nhiệt trên Trái Đất/quy luật địa đới||sự phân bố các đới gió (Tín phong, gió Tây ôn đới, gió Đông cực)/quy luật địa đới]
Q: Hiện tượng “{=x0}” là biểu hiện của
A: {=x1}
W: quy luật địa đới || quy luật đai cao || quy luật địa ô || quy luật thống nhất và hoàn chỉnh của vỏ địa lí
T: “{=x0}” là biểu hiện của {=x1}.
E: {=x0}: {=x1}.

# 10|7|Bài 21.|VD|Quy mô dân số đô thị lớn
V: c=[Tô-ki-ô (Nhật Bản)/37/124||Niu Đê-li (Ấn Độ)/33/1430||Thượng Hải (Trung Quốc)/29/1410||Xao Pao-lô (Bra-xin)/22/216||Mê-hi-cô Xi-ti (Mê-hi-cô)/22/128||Cai-rô (Ai Cập)/22/112||TP. Hồ Chí Minh (Việt Nam)/9.5/101||Hà Nội (Việt Nam)/8.5/101]; k=0.9..1.1:0.01; P=r(c1*k,1)
Q: Giả sử vùng đô thị {=c0} có khoảng {=P} triệu dân, cả nước có khoảng {=c2} triệu dân. Dân số vùng đô thị này chiếm bao nhiêu % dân số cả nước (làm tròn hàng phần mười)?
A: =P/c2*100|1|%
W: P/c2*10; c2/P; 100-P/c2*100
E: $\dfrac{ {=P}}{ {=c2}}\cdot100\%\approx{=P/c2*100|1}$%.

# 10|9|Bài 27.|TH|Năng suất và sản lượng cây trồng
V: S=10..500:5; N=30..80
Q: Một tỉnh có {=S} nghìn ha lúa, năng suất trung bình {=N} tạ/ha (giả định). Sản lượng lúa của tỉnh là bao nhiêu nghìn tấn?
A: =S*N/10||nghìn tấn
W: S*N; S*N/100; S/N*10
E: Sản lượng = diện tích × năng suất $={=S}\cdot10^3\cdot{=N}$ tạ $={=S*N/10}$ nghìn tấn.
Q: Một tỉnh thu hoạch được {=S*N/10} nghìn tấn lúa trên {=S} nghìn ha (giả định). Năng suất lúa trung bình là bao nhiêu tạ/ha?
A: =N||tạ/ha
W: N*10; N/10; S*N/10/S/10
E: Năng suất = sản lượng : diện tích $=\dfrac{ {=S*N/10}\cdot10^4\text{ tạ}}{ {=S}\cdot10^3\text{ ha}}={=N}$ tạ/ha.
I: Tỉnh có {=S} nghìn ha lúa, năng suất {=N} tạ/ha (giả định).
S: Sản lượng lúa là {#S*N/10} nghìn tấn.
S: Nếu năng suất tăng 10% thì sản lượng là {#S*N*1.1/10|1} nghìn tấn.
S!: Năng suất = sản lượng : diện tích.
S?: 1 tạ bằng 1 000 kg.

# 12|3|Bài 24.|TH|Diện tích và dân số các vùng
V: v=[Tây Nguyên/54.5||Đồng bằng sông Cửu Long/40.9||Đồng bằng sông Hồng/21.3||Đông Nam Bộ/23.6||Trung du và miền núi Bắc Bộ/95.2]; p=3..25:0.1
Q: Vùng {=v0} có diện tích khoảng {=v1} nghìn km², giả sử dân số {=p} triệu người. Mật độ dân số là bao nhiêu người/km² (làm tròn hàng đơn vị)?
A: =p*1e6/(v1*1000)|0|người/km²
W: p/v1; p*1e6/v1; p*1e3/v1
E: $\dfrac{ {=p}\cdot10^6}{ {=v1}\cdot10^3}\approx{=p*1e6/(v1*1000)|0}$ người/km².
I: Vùng {=v0} có diện tích khoảng {=v1} nghìn km², dân số giả định {=p} triệu người.
S: Mật độ dân số khoảng {#p*1e6/(v1*1000)|0} người/km².
S!: Đồng bằng sông Hồng là vùng có mật độ dân số cao nhất cả nước.
S?: Tây Nguyên là vùng có mật độ dân số cao nhất cả nước.
S!: Mật độ dân số = số dân : diện tích.

# 10|4|Bài 14.|TH|Thuỷ triều và sóng biển
I: Xét các nhận định về thuỷ quyển.
S!: Thuỷ triều là hiện tượng dao động thường xuyên, có chu kì của mực nước biển.
S!: Thuỷ triều được hình thành chủ yếu do sức hút của Mặt Trăng và Mặt Trời.
S?: Sóng thần chủ yếu do gió mạnh gây ra.
S!: Sóng thần thường do động đất, núi lửa phun trào dưới đáy biển gây ra.
S!: Dòng biển nóng thường chảy từ vùng vĩ độ thấp lên vùng vĩ độ cao.
S?: Nước ngọt chiếm phần lớn khối lượng nước trên Trái Đất.
S!: Nước ngọt chủ yếu tồn tại ở dạng băng tuyết và nước ngầm.

# 10|5|Bài 16.|TH|Thổ nhưỡng quyển
I: Xét các nhận định về đất và thổ nhưỡng quyển.
S!: Đất được hình thành dưới tác động của đá mẹ, khí hậu, sinh vật, địa hình, thời gian và con người.
S!: Đất feralit phổ biến ở vùng đồi núi nhiệt đới ẩm.
S?: Đất phù sa phân bố chủ yếu ở vùng núi cao.
S!: Đất phù sa phân bố chủ yếu ở các đồng bằng châu thổ.
S!: Trồng cây theo đường đồng mức giúp hạn chế xói mòn đất dốc.
S?: Đất là tài nguyên vô hạn, không cần bảo vệ.
S!: Đất badan thích hợp trồng cây công nghiệp lâu năm như cà phê, cao su.

# 12|1|Bài 7.|TH|Đô thị hoá ở Việt Nam
I: Xét các nhận định về đô thị hoá ở Việt Nam.
S!: Tỉ lệ dân thành thị của Việt Nam có xu hướng tăng.
S!: Hà Nội và TP. Hồ Chí Minh là hai đô thị đặc biệt.
S?: Đô thị hoá không gây sức ép lên nhà ở và môi trường.
S!: Đô thị hoá góp phần thúc đẩy chuyển dịch cơ cấu kinh tế.
S!: Ùn tắc giao thông và ô nhiễm là thách thức ở các đô thị lớn.
S?: Phần lớn dân số Việt Nam hiện nay sống ở thành thị.
S!: Phát triển đô thị thông minh là xu hướng hiện nay.

# 11|7|Bài 20.|TH|Nhật Bản
I: Xét các nhận định về Nhật Bản.
S!: Nhật Bản là quốc gia quần đảo nằm ở Đông Á.
S!: Nhật Bản thường xuyên chịu động đất và sóng thần.
S?: Nhật Bản có nguồn khoáng sản phong phú, tự đáp ứng đủ nhu cầu công nghiệp.
S!: Nhật Bản có tỉ lệ người cao tuổi cao, dân số đang giảm.
S!: Ngành công nghiệp chế tạo (ô tô, điện tử, rô bốt) của Nhật Bản rất phát triển.
S?: Đảo Hô-cai-đô là đảo lớn nhất Nhật Bản.
S!: Đảo Hôn-su là đảo lớn nhất Nhật Bản.

# 10|2|Bài 30.|VD|Hiệu ứng phơn khi khối khí vượt núi
V: t=20..30; h=[1000,1500,2000,2500,3000]
Q: Một khối khí ẩm có nhiệt độ {=t}°C ở chân núi phía sườn đón gió (độ cao 0 m), vượt qua dãy núi cao {=h} m. Khi lên cao, nhiệt độ giảm 0,6°C/100 m (không khí ẩm); khi xuống sườn khuất gió, nhiệt độ tăng 1°C/100 m (không khí khô). Nhiệt độ của khối khí ở chân núi sườn khuất gió là bao nhiêu °C?
A: =t-0.6*h/100+h/100|1|°C
W: t; t-0.6*h/100; t+h/100
E: Đỉnh núi: $ {=t}-0{,}6\cdot{=h/100}={=t-0.6*h/100|1}$°C; chân núi sườn khuất gió: $ {=t-0.6*h/100|1}+{=h/100}={=t-0.6*h/100+h/100|1}$°C.
I: Khối khí ẩm {=t}°C ở chân núi sườn đón gió vượt dãy núi cao {=h} m (lên: giảm 0,6°C/100 m; xuống: tăng 1°C/100 m).
S: Nhiệt độ của khối khí tại đỉnh núi là {#t-0.6*h/100|1}°C.
S: Ở chân núi, nhiệt độ sườn khuất gió cao hơn sườn đón gió {#0.4*h/100|1}°C.
S!: Đây là biểu hiện của hiện tượng gió phơn (gió khô nóng).
S?: Sườn khuất gió thường có lượng mưa lớn hơn sườn đón gió.

# 11|0|Bài 30.|TH|Gia tăng dân số tự nhiên
V: sb=10..35; st=5..12
?: sb>st+2
Q: Một quốc gia có tỉ suất sinh thô {=sb}‰ và tỉ suất tử thô {=st}‰. Tỉ suất gia tăng dân số tự nhiên của quốc gia đó là bao nhiêu %?
A: =(sb-st)/10|1|%
W: sb-st; (sb+st)/10; (sb-st)/100
E: $T_g=\dfrac{S-T}{10}=\dfrac{ {=sb}-{=st}}{10}={=(sb-st)/10|1}$%.
I: Một quốc gia có tỉ suất sinh thô {=sb}‰, tỉ suất tử thô {=st}‰.
S: Tỉ suất gia tăng dân số tự nhiên là {#(sb-st)/10|1}%.
S!: Tỉ suất gia tăng dân số tự nhiên là hiệu số giữa tỉ suất sinh thô và tỉ suất tử thô.
S: Nếu số dân đầu năm là 50 triệu người thì số dân tăng tự nhiên trong năm khoảng {#50*(sb-st)/1000|2} triệu người.
S?: Tỉ suất gia tăng dân số tự nhiên đã bao gồm cả số người xuất cư và nhập cư.

# 12|1|Bài 30.|TH|Tỉ lệ dân thành thị
V: tt=[0.4,0.6,0.8,1.0,1.2,1.5,1.8,2.2]; nt=[0.8,1.0,1.2,1.5,1.8,2.0,2.4]
?: tt!=nt
Q: Giả sử một tỉnh có {=tt} triệu dân thành thị và {=nt} triệu dân nông thôn. Tỉ lệ dân thành thị của tỉnh là bao nhiêu % (làm tròn hàng phần mười)?
A: =tt/(tt+nt)*100|1|%
W: tt/nt*100; nt/(tt+nt)*100; tt/(tt+nt)*10
E: Tỉ lệ dân thành thị $=\dfrac{ {=tt}}{ {=tt+nt|1}}\cdot100\%\approx{=tt/(tt+nt)*100|1}$%.
I: Giả sử một tỉnh có {=tt} triệu dân thành thị và {=nt} triệu dân nông thôn.
S: Tổng số dân của tỉnh là {#tt+nt|1} triệu người.
S: Tỉ lệ dân nông thôn của tỉnh khoảng {#nt/(tt+nt)*100|1}%.
S!: Đô thị hoá gắn liền với quá trình công nghiệp hoá và chuyển dịch cơ cấu kinh tế.
S?: Hiện nay, số dân thành thị của Việt Nam nhiều hơn số dân nông thôn.

# 12|2|Bài 31.|TH|Năng suất lúa
V: sl=[1.2,1.5,2.4,3.6,4.2,5.5,7.2,8.1]; dt=[200,250,300,400,500,600,700,800,1000]
?: sl*10000/dt > 30 && sl*10000/dt < 80
Q: Giả sử một tỉnh có sản lượng lúa {=sl} triệu tấn trên diện tích gieo trồng {=dt} nghìn ha. Năng suất lúa của tỉnh là bao nhiêu tạ/ha (làm tròn hàng phần mười)?
A: =sl*10000/dt|1|tạ/ha
W: sl*1000/dt; dt/sl/10; sl*100000/dt
E: Năng suất $=\dfrac{ {=sl}\cdot10^7\ \text{tạ}}{ {=dt}\cdot10^3\ \text{ha}}\approx{=sl*10000/dt|1}$ tạ/ha.
I: Giả sử một tỉnh có sản lượng lúa {=sl} triệu tấn, diện tích gieo trồng {=dt} nghìn ha.
S: Năng suất lúa của tỉnh khoảng {#sl*10000/dt|1} tạ/ha.
S!: Năng suất lúa được tính bằng sản lượng chia cho diện tích gieo trồng.
S: Sản lượng lúa của tỉnh tính bằng tạ là {#sl*10000000} tạ.
S?: Đồng bằng sông Hồng là vùng có sản lượng lúa lớn nhất nước ta.

# 10|0|Bài 31.|VD|Giờ địa phương theo kinh độ
V: a=100..110; b=[15,30,45,60,75,90,120,135,150]
?: a!=b
Q: Hai địa điểm cùng ở bán cầu Đông có kinh độ {=a}°Đ và {=b}°Đ. Chênh lệch giờ địa phương (giờ Mặt Trời) giữa hai địa điểm là bao nhiêu phút?
A: =abs(a-b)*4||phút
W: abs(a-b)*15; abs(a-b)*60; abs(a-b)
E: Mỗi độ kinh tuyến chênh 4 phút: $ {=abs(a-b)}\cdot4={=abs(a-b)*4}$ phút.
I: Hai địa điểm có kinh độ {=a}°Đ và {=b}°Đ.
S: Chênh lệch kinh độ giữa hai địa điểm là {#abs(a-b)}°.
S: Chênh lệch giờ địa phương là {#abs(a-b)*4} phút.
S!: Địa điểm nằm ở phía đông có giờ địa phương sớm hơn.
S?: Giờ địa phương giống nhau ở mọi nơi trên cùng một vĩ tuyến.

# 11|1|Bài 31.|TH|Cán cân xuất nhập khẩu
V: xk=[120,150,180,200,250,300,350,400]; nk=[110,140,170,210,240,320,330,390]
?: xk!=nk
Q: Giả sử năm nọ, giá trị xuất khẩu của một quốc gia là {=xk} tỉ USD, giá trị nhập khẩu là {=nk} tỉ USD. Cán cân xuất nhập khẩu của quốc gia đó là bao nhiêu tỉ USD?
A: =xk-nk||tỉ USD
W: xk+nk; nk-xk; (xk+nk)/2
E: Cán cân XNK = xuất khẩu − nhập khẩu = {=xk} − {=nk} = {=xk-nk} tỉ USD.
I: Giá trị xuất khẩu {=xk} tỉ USD, nhập khẩu {=nk} tỉ USD.
S: Tổng kim ngạch xuất nhập khẩu là {#xk+nk} tỉ USD.
S: Cán cân xuất nhập khẩu là {#xk-nk} tỉ USD.
S!: Cán cân xuất nhập khẩu dương khi giá trị xuất khẩu lớn hơn giá trị nhập khẩu.
S: Tỉ lệ giá trị xuất khẩu so với nhập khẩu khoảng {#xk/nk*100|1}%.
`,
su: String.raw`
# 12|2|Bài 8.|VD|Khoảng cách thời gian giữa các sự kiện
V: a=[Nguyễn Tất Thành ra đi tìm đường cứu nước/1911||Đảng Cộng sản Việt Nam ra đời/1930||Cách mạng tháng Tám thành công/1945||Toàn quốc kháng chiến chống thực dân Pháp/1946||Chiến thắng Biên giới thu – đông/1950||Chiến thắng Điện Biên Phủ/1954||Phong trào Đồng khởi/1960||Tổng tiến công và nổi dậy Xuân Mậu Thân/1968||Hiệp định Pa-ri được kí kết/1973||Giải phóng hoàn toàn miền Nam/1975||Việt Nam gia nhập Liên hợp quốc/1977||Đại hội VI khởi xướng công cuộc Đổi mới/1986||Việt Nam gia nhập ASEAN/1995||Việt Nam gia nhập WTO/2007]; b=[Nguyễn Tất Thành ra đi tìm đường cứu nước/1911||Đảng Cộng sản Việt Nam ra đời/1930||Cách mạng tháng Tám thành công/1945||Toàn quốc kháng chiến chống thực dân Pháp/1946||Chiến thắng Biên giới thu – đông/1950||Chiến thắng Điện Biên Phủ/1954||Phong trào Đồng khởi/1960||Tổng tiến công và nổi dậy Xuân Mậu Thân/1968||Hiệp định Pa-ri được kí kết/1973||Giải phóng hoàn toàn miền Nam/1975||Việt Nam gia nhập Liên hợp quốc/1977||Đại hội VI khởi xướng công cuộc Đổi mới/1986||Việt Nam gia nhập ASEAN/1995||Việt Nam gia nhập WTO/2007]
?: a1!==b1
O: @a.1
Q: Từ sự kiện “{=a0}” ({=a1}) đến sự kiện “{=b0}” ({=b1}) cách nhau bao nhiêu năm?
A: =abs(a1-b1)||năm
W: abs(a1-b1)+1; abs(a1-b1)-1; abs(a1-b1)+10
E: $|{=a1}-{=b1}|={=abs(a1-b1)}$ năm.
V: Y=[2025,2026,2027,2030,2035,2045]
Q: Năm {=Y} là kỉ niệm bao nhiêu năm sự kiện “{=a0}”?
?: Y>a1
A: =Y-a1||năm
W: Y-a1+1; Y-a1-1; Y-a1+5
E: {=Y} − {=a1} = {=Y-a1} năm.
I: Xét các sự kiện lịch sử Việt Nam thời hiện đại.
S!: Đảng Cộng sản Việt Nam ra đời năm 1930.
S!: Chiến thắng Điện Biên Phủ diễn ra năm 1954.
S?: Hiệp định Pa-ri được kí kết năm 1954.
S!: Miền Nam được giải phóng hoàn toàn năm 1975.
S?: Việt Nam gia nhập ASEAN năm 2007.
S!: Đại hội VI của Đảng (1986) khởi xướng công cuộc Đổi mới.
S?: Cách mạng tháng Tám thành công năm 1954.
S!: Việt Nam trở thành thành viên WTO năm 2007.

# 10|0|Bài 2.|TH|Cách tính thời gian trong lịch sử
V: e=[Ngô Quyền chiến thắng Bạch Đằng/938||Lý Công Uẩn dời đô ra Thăng Long/1010||Kháng chiến chống Tống thắng lợi/1077||Chiến thắng Bạch Đằng năm 1288/1288||Khởi nghĩa Lam Sơn thắng lợi/1427||Quang Trung đại phá quân Thanh/1789||Cách mạng tư sản Pháp bùng nổ/1789||Cách mạng tháng Mười Nga thành công/1917||Chiến tranh thế giới thứ hai kết thúc/1945||Christopher Columbus đến châu Mỹ/1492||Phát minh máy in của Gutenberg (khoảng)/1450||Tuyên ngôn Độc lập của Hoa Kỳ/1776]
O: @e.1
Q: Sự kiện “{=e0}” (năm {=e1}) diễn ra vào thế kỉ thứ mấy?
A: =floor((e1-1)/100)+1
W: floor(e1/100); floor((e1-1)/100)+2; floor((e1-1)/100)
E: Năm {=e1} thuộc thế kỉ {=floor((e1-1)/100)+1} (thế kỉ thứ n gồm các năm từ $100(n-1)+1$ đến $100n$).
V: Y=[2025,2026,2030]
Q: Tính đến năm {=Y}, sự kiện “{=e0}” (năm {=e1}) đã cách đây bao nhiêu năm?
A: =Y-e1||năm
W: Y-e1+1; Y-e1-1; Y-e1+100
E: {=Y} − {=e1} = {=Y-e1} năm.
I: Xét các quy ước tính thời gian trong lịch sử.
S!: Một thế kỉ là 100 năm, một thiên niên kỉ là 1 000 năm.
S!: Năm 938 thuộc thế kỉ X.
S?: Năm 1945 thuộc thế kỉ XIX.
S!: Âm lịch được tính theo chu kì Mặt Trăng quay quanh Trái Đất.
S!: Dương lịch được tính theo chu kì Trái Đất quay quanh Mặt Trời.
S?: Công lịch lấy năm sinh của Khổng Tử làm năm đầu tiên.
S!: Năm 2000 thuộc thế kỉ XX.

# 10|1|Bài 4.|TH|Thành tựu các nền văn minh cổ – trung đại|mc
V: x=[kim tự tháp Gi-za/Ai Cập cổ đại||Vạn Lý Trường Thành/Trung Quốc||đền Pác-tê-nông/Hy Lạp cổ đại||đấu trường Cô-li-dê/La Mã cổ đại||lăng Ta-giơ Ma-han/Ấn Độ||chữ hình nêm/Lưỡng Hà||bộ luật Ham-mu-ra-bi/Lưỡng Hà||chữ số 0 và hệ đếm thập phân/Ấn Độ||giấy, la bàn, thuốc súng/Trung Quốc||sử thi I-li-át và Ô-đi-xê/Hy Lạp cổ đại||lịch dựa theo chu kì nước sông Nin/Ai Cập cổ đại]
Q: Thành tựu “{=x0}” gắn với nền văn minh nào?
A: {=x1}
W: Ai Cập cổ đại || Trung Quốc || Hy Lạp cổ đại || La Mã cổ đại || Ấn Độ || Lưỡng Hà
T: Thành tựu “{=x0}” thuộc văn minh {=x1}.
E: {=x0}: {=x1}.

# 10|1|Bài 5.|TH|Văn minh Phục hưng|mc
V: x=[Lê-ô-na-đô đa Vin-xi/hoạ sĩ, nhà khoa học – bức “Nàng Mô-na Li-da”||Mi-ken-lăng-giơ/nhà điêu khắc – tượng “Đa-vít”||Sếch-xpia/nhà soạn kịch – “Rô-mê-ô và Giu-li-ét”||Cô-péc-ních/nhà thiên văn – thuyết nhật tâm||Ga-li-lê/nhà khoa học – cải tiến kính thiên văn||Xéc-van-tét/nhà văn – “Đôn Ki-hô-tê”]
Q: Đóng góp tiêu biểu của {=x0} thời Phục hưng là
A: {=x1}
W: @x.1
T: {=x0}: {=x1}.
E: {=x0}: {=x1}.
Q: Nhân vật thời Phục hưng gắn với “{=x1}” là
A: {=x0}
W: @x.0

# 10|2|Bài 6.|TH|Các cuộc cách mạng công nghiệp|mc
V: x=[máy hơi nước cải tiến/Giêm Oát||đầu máy xe lửa/Xti-phen-xơn||tàu thuỷ chạy bằng hơi nước/Phun-tơn||điện thoại/Gra-ham Beo||bóng đèn sợi đốt (thương mại hoá)/Ê-đi-xơn||dây chuyền sản xuất ô tô/Hen-ri Pho||máy kéo sợi Gien-ni/Giêm Ha-gri-vơ||World Wide Web/Tim Béc-nơ Li||máy bay có động cơ/anh em nhà Rai-tơ]
Q: Phát minh/ứng dụng “{=x0}” trong các cuộc cách mạng công nghiệp gắn với tên tuổi
A: {=x1}
W: @x.1
T: “{=x0}” gắn với {=x1}.
E: {=x0}: {=x1}.
Q: {=x1} gắn với phát minh/ứng dụng nào sau đây?
A: {=x0}
W: @x.0

# 10|2|Bài 7.|TH|Đặc trưng các cuộc cách mạng công nghiệp
I: Xét các nhận định về các cuộc cách mạng công nghiệp.
S!: Cách mạng công nghiệp lần thứ nhất bắt đầu ở Anh vào nửa sau thế kỉ XVIII.
S!: Cách mạng công nghiệp lần thứ hai gắn với điện năng và sản xuất dây chuyền hàng loạt.
S?: Cách mạng công nghiệp lần thứ ba gắn với máy hơi nước.
S!: Cách mạng công nghiệp lần thứ ba gắn với điện tử, máy tính và tự động hoá.
S!: Trí tuệ nhân tạo, Internet kết nối vạn vật và dữ liệu lớn là đặc trưng của cách mạng công nghiệp lần thứ tư.
S?: Các cuộc cách mạng công nghiệp không tác động đến đời sống xã hội.
S!: Cách mạng công nghiệp làm tăng năng suất lao động.
S?: Cách mạng công nghiệp lần thứ tư bắt đầu từ thế kỉ XVIII.

# 10|3|Bài 8.|TH|Văn minh Đông Nam Á|mc
V: x=[Ăng-co Vát/Campuchia||Bô-rô-bu-đua/In-đô-nê-xi-a||chùa Vàng Shwedagon/Mi-an-ma||thạt Luổng/Lào||thánh địa Mỹ Sơn/Việt Nam||cố đô Ayutthaya/Thái Lan||đền Prambanan/In-đô-nê-xi-a||kinh đô Pa-gan (Bagan)/Mi-an-ma]
Q: Công trình kiến trúc “{=x0}” thuộc quốc gia nào ngày nay?
A: {=x1}
W: Campuchia || In-đô-nê-xi-a || Mi-an-ma || Lào || Việt Nam || Thái Lan
T: Công trình “{=x0}” thuộc {=x1}.
E: {=x0}: {=x1}.

# 10|4|Bài 9.|TH|Các nền văn minh cổ trên đất nước Việt Nam
I: Xét các nhận định về các nền văn minh cổ trên lãnh thổ Việt Nam.
S!: Văn minh Văn Lang – Âu Lạc hình thành trên cơ sở nền văn hoá Đông Sơn.
S!: Văn minh Chăm-pa phát triển chủ yếu ở khu vực miền Trung Việt Nam ngày nay.
S!: Văn minh Phù Nam hình thành ở khu vực Nam Bộ, gắn với văn hoá Óc Eo.
S?: Kinh đô của nước Âu Lạc đặt ở Mỹ Sơn.
S!: Thành Cổ Loa là kinh đô của nước Âu Lạc thời An Dương Vương.
S!: Trống đồng Đông Sơn là biểu tượng tiêu biểu của văn minh Văn Lang – Âu Lạc.
S?: Cư dân Văn Lang – Âu Lạc chủ yếu sống bằng nghề du mục.
S!: Văn minh Đại Việt phát triển rực rỡ dưới các triều Lý, Trần, Lê sơ.

# 10|5|Bài 11.|TH|Cộng đồng các dân tộc Việt Nam
I: Xét các nhận định về cộng đồng các dân tộc Việt Nam.
S!: Việt Nam có 54 dân tộc.
S!: Dân tộc Kinh chiếm đa số dân số cả nước (khoảng 85%).
S?: Việt Nam có 64 dân tộc.
S!: Các dân tộc Việt Nam được phân chia theo các ngữ hệ khác nhau.
S!: Dân tộc Kinh thuộc nhóm ngôn ngữ Việt – Mường.
S!: Khối đại đoàn kết toàn dân tộc là nguồn sức mạnh trong dựng nước và giữ nước.
S?: Chính sách dân tộc của Nhà nước Việt Nam chỉ ưu tiên dân tộc Kinh.
S!: Các dân tộc ở Việt Nam bình đẳng, đoàn kết, tôn trọng và giúp nhau cùng phát triển.

# 11|0|Bài 1.|TH|Các cuộc cách mạng tư sản|mc
V: x=[Cách mạng Hà Lan/thế kỉ XVI, lật đổ ách thống trị của Tây Ban Nha||Cách mạng tư sản Anh/thế kỉ XVII, xác lập chế độ quân chủ lập hiến||Chiến tranh giành độc lập ở Bắc Mỹ/thế kỉ XVIII, khai sinh Hợp chúng quốc Hoa Kỳ||Cách mạng tư sản Pháp/cuối thế kỉ XVIII, ra đời Tuyên ngôn Nhân quyền và Dân quyền]
Q: Đặc điểm gắn với {=x0} là
A: {=x1}
W: @x.1
E: {=x0}: {=x1}.

# 11|3|Bài 7.|TH|Các cuộc kháng chiến và khởi nghĩa tiêu biểu|mc
V: x=[Khởi nghĩa Hai Bà Trưng (năm 40)/Trưng Trắc, Trưng Nhị||Khởi nghĩa Bà Triệu (năm 248)/Triệu Thị Trinh||Khởi nghĩa Lý Bí (năm 542)/Lý Bí||Chiến thắng Bạch Đằng năm 938/Ngô Quyền||Kháng chiến chống Tống năm 981/Lê Hoàn||Phòng tuyến sông Như Nguyệt (1077)/Lý Thường Kiệt||Chiến thắng Bạch Đằng năm 1288/Trần Quốc Tuấn||Khởi nghĩa Lam Sơn (1418 – 1427)/Lê Lợi||Chiến thắng Rạch Gầm – Xoài Mút (1785)/Nguyễn Huệ]
Q: Người lãnh đạo/chỉ huy “{=x0}” là
A: {=x1}
W: @x.1
T: Người lãnh đạo/chỉ huy “{=x0}” là {=x1}.
E: {=x0}: {=x1}.
Q: {=x1} là người lãnh đạo/chỉ huy sự kiện nào sau đây?
A: {=x0}
W: @x.0

# 11|4|Bài 9.|TH|Các triều đại và người sáng lập|mc
V: x=[nhà Đinh/Đinh Bộ Lĩnh/968||nhà Tiền Lê/Lê Hoàn/980||nhà Lý/Lý Công Uẩn/1009||nhà Trần/Trần Cảnh (Trần Thái Tông)/1226||nhà Hồ/Hồ Quý Ly/1400||nhà Lê sơ/Lê Lợi/1428||nhà Mạc/Mạc Đăng Dung/1527||nhà Nguyễn/Nguyễn Ánh (Gia Long)/1802]; dd=1..12
O: @x.2
Q: Người sáng lập {=x0} là
A: {=x1}
W: @x.1
T: {=x0} do {=x1} sáng lập.
E: {=x0}: {=x1} (năm {=x2}).
Q: {=x0} được thành lập vào năm nào?
A: =x2
W: x2+dd; x2-dd; x2+2*dd
E: {=x0}: năm {=x2}.

# 11|4|Bài 10.|TH|Các cuộc cải cách trong lịch sử Việt Nam
I: Xét các nhận định về các cuộc cải cách trong lịch sử Việt Nam.
S!: Cải cách của Hồ Quý Ly diễn ra cuối thế kỉ XIV – đầu thế kỉ XV.
S!: Hồ Quý Ly cho phát hành tiền giấy “Thông bảo hội sao”.
S!: Lê Thánh Tông chia cả nước thành 13 đạo thừa tuyên.
S?: Minh Mạng chia cả nước thành 13 đạo thừa tuyên.
S!: Minh Mạng chia cả nước thành 30 tỉnh và phủ Thừa Thiên.
S!: Bộ luật Hồng Đức được ban hành dưới thời Lê sơ.
S?: Cải cách Minh Mạng diễn ra dưới thời nhà Trần.
S!: Cuộc cải cách của Lê Thánh Tông góp phần tăng cường quyền lực của nhà vua.

# 11|5|Bài 12.|TH|Biển Đông và chủ quyền biển đảo
I: Xét các nhận định về Biển Đông và chủ quyền biển đảo của Việt Nam.
S!: Hoàng Sa và Trường Sa là hai quần đảo của Việt Nam trên Biển Đông.
S!: Đội Hoàng Sa được các chúa Nguyễn thành lập để khai thác, quản lí quần đảo Hoàng Sa.
S!: Năm 1982, Liên hợp quốc thông qua Công ước về Luật Biển (UNCLOS).
S!: Việt Nam phê chuẩn UNCLOS năm 1994.
S?: Biển Đông nối liền Thái Bình Dương với Đại Tây Dương.
S!: Luật Biển Việt Nam được Quốc hội thông qua năm 2012.
S?: Việt Nam chủ trương giải quyết tranh chấp trên Biển Đông bằng vũ lực.
S!: Việt Nam chủ trương giải quyết các tranh chấp bằng biện pháp hoà bình, trên cơ sở luật pháp quốc tế.

# 12|0|Bài 1.|TH|Liên hợp quốc
I: Xét các nhận định về tổ chức Liên hợp quốc.
S!: Liên hợp quốc chính thức được thành lập ngày 24-10-1945.
S!: Trụ sở chính của Liên hợp quốc đặt tại Niu Oóc (Hoa Kỳ).
S!: Hội đồng Bảo an Liên hợp quốc có 5 uỷ viên thường trực.
S?: Việt Nam gia nhập Liên hợp quốc năm 1995.
S!: Việt Nam gia nhập Liên hợp quốc năm 1977.
S?: Liên hợp quốc được thành lập ngay sau Chiến tranh thế giới thứ nhất.
S!: Hội nghị I-an-ta (2-1945) thống nhất việc thành lập tổ chức Liên hợp quốc.
S!: Việt Nam hai lần là uỷ viên không thường trực Hội đồng Bảo an (2008 – 2009 và 2020 – 2021).

# 12|0|Bài 4.|TH|Hiệp hội các quốc gia Đông Nam Á (ASEAN)
I: Xét các nhận định về Hiệp hội các quốc gia Đông Nam Á (ASEAN).
S!: ASEAN được thành lập năm 1967 tại Băng Cốc (Thái Lan).
S!: Năm nước sáng lập ASEAN gồm In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po và Thái Lan.
S!: Việt Nam gia nhập ASEAN năm 1995.
S?: Việt Nam là một trong năm nước sáng lập ASEAN.
S!: Cộng đồng ASEAN được thành lập vào cuối năm 2015.
S?: ASEAN là một liên minh quân sự của các nước Đông Nam Á.
S!: Hiến chương ASEAN được thông qua năm 2007.
S!: Bru-nây gia nhập ASEAN năm 1984.

# 12|0|Bài 2.|TH|Trật tự thế giới sau Chiến tranh thế giới thứ hai|mc
V: e=[Kế hoạch Mác-san được công bố/1947||Tổ chức Hiệp ước Bắc Đại Tây Dương (NATO) ra đời/1949||Tổ chức Hiệp ước Vác-sa-va thành lập/1955||Hội nghị Man-ta, Mỹ và Liên Xô tuyên bố chấm dứt Chiến tranh lạnh/1989||Liên Xô tan rã, trật tự hai cực I-an-ta sụp đổ/1991||Hiệp ước Ma-xtrích có hiệu lực, Liên minh châu Âu ra đời/1993||Liên hợp quốc chính thức thành lập/1945||Hội đồng Tương trợ kinh tế (SEV) thành lập/1949]; dd=1..9
O: @e.1
Q: Sự kiện “{=e0}” diễn ra vào năm nào?
A: =e1
W: e1+dd; e1-dd; e1+2*dd; e1-3*dd
T: Sự kiện “{=e0}” diễn ra năm {=e1}.
E: {=e0}: năm {=e1}.

# 12|2|Bài 7.|TH|Chiến dịch Điện Biên Phủ 1954
I: Xét các nhận định về chiến dịch Điện Biên Phủ năm 1954.
S!: Chiến dịch Điện Biên Phủ kết thúc thắng lợi ngày 7-5-1954.
S!: Chiến dịch diễn ra trong 56 ngày đêm.
S!: Đại tướng Võ Nguyên Giáp là Chỉ huy trưởng kiêm Bí thư Đảng uỷ chiến dịch.
S?: Thắng lợi Điện Biên Phủ buộc Pháp kí Hiệp định Pa-ri.
S!: Thắng lợi Điện Biên Phủ buộc Pháp kí Hiệp định Giơ-ne-vơ về Đông Dương (7-1954).
S?: Phương châm tác chiến cuối cùng được lựa chọn là “đánh nhanh, thắng nhanh”.
S!: Phương châm tác chiến được chuyển thành “đánh chắc, tiến chắc”.
S?: Tập đoàn cứ điểm Điện Biên Phủ được chia thành 2 phân khu.

# 12|3|Bài 10.|TH|Công cuộc Đổi mới
I: Xét các nhận định về công cuộc Đổi mới ở Việt Nam.
S!: Đường lối Đổi mới được đề ra tại Đại hội đại biểu toàn quốc lần thứ VI của Đảng (12-1986).
S!: Đổi mới kinh tế là trọng tâm, gắn với đổi mới hệ thống chính trị.
S?: Công cuộc Đổi mới bắt đầu từ năm 1975.
S!: Việt Nam chuyển sang nền kinh tế thị trường định hướng xã hội chủ nghĩa.
S?: Đổi mới là thay đổi mục tiêu chủ nghĩa xã hội.
S!: Năm 2007, Việt Nam trở thành thành viên chính thức của WTO.
S?: Việt Nam bình thường hoá quan hệ ngoại giao với Hoa Kỳ năm 2000.
S!: Năm 1995, Việt Nam gia nhập ASEAN và bình thường hoá quan hệ ngoại giao với Hoa Kỳ.

# 12|4|Bài 13.|TH|Các hiệp định và mốc đối ngoại|mc
V: x=[Hiệp định Sơ bộ/6-3-1946||Hiệp định Giơ-ne-vơ về Đông Dương/21-7-1954||Hiệp định Pa-ri về Việt Nam/27-1-1973||Việt Nam gia nhập Liên hợp quốc/20-9-1977||Việt Nam gia nhập ASEAN/28-7-1995||Việt Nam gia nhập WTO/11-1-2007]
Q: Mốc đối ngoại “{=x0}” diễn ra vào ngày
A: {=x1}
W: @x.1
T: “{=x0}” diễn ra ngày {=x1}.
E: {=x0}: {=x1}.

# 12|5|Bài 14.|TH|Chủ tịch Hồ Chí Minh
I: Xét các nhận định về cuộc đời và sự nghiệp của Chủ tịch Hồ Chí Minh.
S!: Ngày 5-6-1911, Nguyễn Tất Thành rời bến cảng Nhà Rồng ra đi tìm đường cứu nước.
S!: Năm 1920, Nguyễn Ái Quốc đọc Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của Lê-nin.
S!: Ngày 2-9-1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.
S?: Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng năm 1945.
S!: Năm 1941, Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng.
S!: Năm 1987, UNESCO ra nghị quyết tôn vinh Chủ tịch Hồ Chí Minh là Anh hùng giải phóng dân tộc, Nhà văn hoá kiệt xuất.
S?: Hội nghị thành lập Đảng Cộng sản Việt Nam diễn ra ở Pa-ri (Pháp).
S!: Hội nghị thành lập Đảng Cộng sản Việt Nam diễn ra đầu năm 1930 tại Hương Cảng (Trung Quốc).

# 11|1|Bài 3.|TH|Chủ nghĩa xã hội từ năm 1917
I: Xét các nhận định về chủ nghĩa xã hội từ năm 1917 đến nay.
S!: Cách mạng tháng Mười Nga thắng lợi năm 1917.
S!: Liên bang Cộng hoà xã hội chủ nghĩa Xô viết (Liên Xô) được thành lập năm 1922.
S?: Liên Xô tan rã năm 1975.
S!: Liên Xô tan rã năm 1991.
S!: Sau Chiến tranh thế giới thứ hai, hệ thống xã hội chủ nghĩa hình thành và mở rộng.
S?: Trung Quốc bắt đầu cải cách mở cửa từ năm 2000.
S!: Trung Quốc tiến hành cải cách mở cửa từ năm 1978.
S!: Việt Nam, Trung Quốc, Lào, Cu-ba là các nước đang xây dựng chủ nghĩa xã hội.

# 11|2|Bài 6.|TH|Đông Nam Á giành độc lập|mc
V: x=[In-đô-nê-xi-a/1945||Việt Nam (Cách mạng tháng Tám)/1945||Lào (tuyên bố độc lập)/1945||Phi-líp-pin/1946||Mi-an-ma/1948||Ma-lai-xi-a (Liên bang Ma-lai-a)/1957||Xin-ga-po/1965||Bru-nây/1984]; dd=1..9
O: @x.1
Q: {=x0} giành/tuyên bố độc lập vào năm
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: {=x0} giành/tuyên bố độc lập năm {=x1}.
E: {=x0}: {=x1}.

# 10|0|Bài 1.|TH|Lịch sử và Sử học
I: Xét các nhận định về lịch sử và sử học.
S!: Lịch sử là những gì đã diễn ra trong quá khứ của loài người.
S!: Sử học là khoa học nghiên cứu về quá khứ của loài người.
S!: Nguồn sử liệu gồm tư liệu chữ viết, hiện vật, truyền miệng, tư liệu gốc và tư liệu phái sinh.
S?: Truyền thuyết dân gian là nguồn sử liệu hoàn toàn chính xác, không cần kiểm chứng.
S!: Hiểu biết lịch sử giúp con người rút ra bài học cho hiện tại và tương lai.
S!: Bảo tồn di sản văn hoá là trách nhiệm của toàn xã hội.
S?: Chỉ các nhà sử học mới cần tìm hiểu lịch sử.
S!: Sử học có tính khách quan, trung thực và khoa học.

# 10|4|Bài 10.|TH|Văn minh Đại Việt
I: Xét các nhận định về văn minh Đại Việt.
S!: Năm 1070, nhà Lý cho xây dựng Văn Miếu ở Thăng Long.
S!: Năm 1075, nhà Lý tổ chức khoa thi đầu tiên.
S?: Quốc Tử Giám được xây dựng dưới thời nhà Nguyễn.
S!: Bộ “Đại Việt sử kí toàn thư” được biên soạn dưới thời Lê sơ.
S!: Chữ Nôm được sử dụng trong sáng tác văn học, tiêu biểu là “Truyện Kiều”.
S?: Văn minh Đại Việt không chịu ảnh hưởng của văn hoá bên ngoài.
S!: Hoàng thành Thăng Long được UNESCO công nhận là Di sản văn hoá thế giới.
S!: Nghề trồng lúa nước là nền tảng của nền kinh tế Đại Việt.

# 11|0|Bài 2.|TH|Sự xác lập và phát triển của chủ nghĩa tư bản
I: Xét các nhận định về sự xác lập và phát triển của chủ nghĩa tư bản.
S!: Cuộc Duy tân Minh Trị (1868) đưa Nhật Bản phát triển theo con đường tư bản chủ nghĩa.
S!: Cách mạng tư sản Pháp năm 1789 thông qua bản Tuyên ngôn Nhân quyền và Dân quyền.
S?: Chủ nghĩa tư bản được xác lập trên phạm vi thế giới từ thế kỉ XIV.
S!: Cuối thế kỉ XIX – đầu thế kỉ XX, chủ nghĩa tư bản chuyển sang giai đoạn chủ nghĩa đế quốc.
S!: Chủ nghĩa tư bản hiện đại có khả năng điều chỉnh để thích nghi và phát triển.
S?: Cách mạng tư sản Anh diễn ra vào thế kỉ XX.
S!: Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ dẫn tới sự ra đời của Hoa Kỳ.

# 11|3|Bài 8.|TH|Kháng chiến chống quân Mông – Nguyên
I: Xét các nhận định về ba lần kháng chiến chống quân xâm lược Mông – Nguyên (thế kỉ XIII).
S!: Nhà Trần ba lần kháng chiến chống quân Mông – Nguyên vào các năm 1258, 1285 và 1287 – 1288.
S!: Trần Quốc Tuấn là Tổng chỉ huy quân đội trong các cuộc kháng chiến lần thứ hai và thứ ba.
S!: Hội nghị Diên Hồng thể hiện tinh thần đoàn kết toàn dân đánh giặc.
S?: Chiến thắng Bạch Đằng năm 1288 kết thúc cuộc kháng chiến chống quân Tống.
S!: Kế sách “vườn không nhà trống” được nhà Trần vận dụng hiệu quả.
S?: Nhà Trần chỉ kháng chiến chống Mông – Nguyên một lần.
S!: “Hịch tướng sĩ” do Trần Quốc Tuấn soạn để khích lệ tướng sĩ.

# 12|1|Bài 6.|TH|Cách mạng tháng Tám năm 1945
I: Xét các nhận định về Cách mạng tháng Tám năm 1945.
S!: Ngày 13-8-1945, Uỷ ban Khởi nghĩa toàn quốc được thành lập.
S!: Từ ngày 14 đến 28-8-1945, tổng khởi nghĩa giành chính quyền thắng lợi trong cả nước.
S!: Ngày 19-8-1945, khởi nghĩa giành chính quyền thắng lợi ở Hà Nội.
S?: Cách mạng tháng Tám diễn ra khi phát xít Nhật đang thắng thế trong chiến tranh.
S!: Cách mạng tháng Tám thành công đã khai sinh nước Việt Nam Dân chủ Cộng hoà.
S!: Ngày 30-8-1945, vua Bảo Đại thoái vị.
S?: Cách mạng tháng Tám thắng lợi chủ yếu nhờ sự giúp đỡ của quân Đồng minh.
S!: Mặt trận Việt Minh có vai trò quan trọng trong việc tập hợp lực lượng cách mạng.

# 12|2|Bài 8.|TH|Kháng chiến chống Mỹ, cứu nước (1954 – 1975)
I: Xét các nhận định về cuộc kháng chiến chống Mỹ, cứu nước (1954 – 1975).
S!: Phong trào “Đồng khởi” (1959 – 1960) đánh dấu bước phát triển của cách mạng miền Nam.
S!: Cuộc Tổng tiến công và nổi dậy Xuân Mậu Thân diễn ra năm 1968.
S!: Hiệp định Pa-ri về Việt Nam được kí kết ngày 27-1-1973.
S?: Chiến dịch Hồ Chí Minh diễn ra năm 1972.
S!: Chiến dịch Hồ Chí Minh toàn thắng ngày 30-4-1975.
S!: Thắng lợi của trận “Điện Biên Phủ trên không” cuối năm 1972 buộc Mỹ phải kí Hiệp định Pa-ri (27-1-1973).
S?: Hiệp định Pa-ri quy định Mỹ được tiếp tục để quân ở lại miền Nam Việt Nam.
S!: Miền Bắc vừa xây dựng chủ nghĩa xã hội vừa là hậu phương lớn chi viện cho miền Nam.

# 12|0|Bài 3.|TH|Chiến tranh lạnh
I: Xét các nhận định về Chiến tranh lạnh.
S!: Chiến tranh lạnh là cuộc đối đầu giữa hai phe do Mỹ và Liên Xô đứng đầu.
S!: Học thuyết Tru-man (1947) được xem là khởi đầu Chiến tranh lạnh.
S?: Chiến tranh lạnh là cuộc chiến tranh trực tiếp giữa quân đội Mỹ và Liên Xô.
S!: Tháng 12-1989, Mỹ và Liên Xô tuyên bố chấm dứt Chiến tranh lạnh.
S!: Bức tường Béc-lin sụp đổ năm 1989.
S?: NATO được thành lập năm 1975.
S!: Chạy đua vũ trang là một biểu hiện của Chiến tranh lạnh.

# 12|4|Bài 12.|TH|Đối ngoại Việt Nam thời kì Đổi mới
I: Xét các nhận định về hoạt động đối ngoại của Việt Nam thời kì Đổi mới.
S!: Việt Nam thực hiện đường lối đối ngoại độc lập, tự chủ, đa phương hoá, đa dạng hoá.
S!: Năm 1995, Việt Nam gia nhập ASEAN.
S!: Năm 2007, Việt Nam trở thành thành viên WTO.
S?: Việt Nam chỉ quan hệ với các nước xã hội chủ nghĩa.
S!: Việt Nam tham gia Hiệp định Đối tác Toàn diện và Tiến bộ xuyên Thái Bình Dương (CPTPP).
S!: Việt Nam tham gia lực lượng gìn giữ hoà bình của Liên hợp quốc.
S?: Việt Nam chưa từng đảm nhiệm vị trí Chủ tịch ASEAN.
S!: Việt Nam là Chủ tịch ASEAN năm 2020.

# 12|5|Bài 15.|TH|Dấu ấn Hồ Chí Minh trong lòng nhân dân thế giới
I: Xét các nhận định về Chủ tịch Hồ Chí Minh.
S!: Chủ tịch Hồ Chí Minh là người sáng lập Đảng Cộng sản Việt Nam.
S!: “Không có gì quý hơn độc lập, tự do” là tư tưởng nổi tiếng của Chủ tịch Hồ Chí Minh.
S?: Chủ tịch Hồ Chí Minh chưa từng hoạt động ở nước ngoài.
S!: Nhiều nước trên thế giới có tượng đài, đường phố mang tên Hồ Chí Minh.
S!: Tác phẩm “Nhật kí trong tù” được Hồ Chí Minh sáng tác bằng chữ Hán.
S?: Bản “Tuyên ngôn Độc lập” được công bố năm 1954.
S!: Học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh là nhiệm vụ của mỗi người.

# 12|3|Bài 11.|TH|Thành tựu của công cuộc Đổi mới|mc
V: x=[Việt Nam ra khỏi tình trạng khủng hoảng kinh tế – xã hội/1996||Việt Nam ra khỏi nhóm nước có thu nhập thấp/2008||Việt Nam kí Hiệp định Thương mại tự do với EU (EVFTA)/2019||Việt Nam gia nhập WTO/2007||Việt Nam bình thường hoá quan hệ với Hoa Kỳ/1995||Việt Nam tham gia CPTPP (kí kết)/2018]; dd=1..9
O: @x.1
Q: Mốc “{=x0}” gắn với năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Mốc “{=x0}” gắn với năm {=x1}.
E: {=x0}: {=x1}.

# 11|3|Bài 8.|TH|Phong trào yêu nước chống Pháp cuối thế kỉ XIX – đầu thế kỉ XX|mc
V: x=[phong trào Đông du/Phan Bội Châu||cuộc vận động Duy tân/Phan Châu Trinh||khởi nghĩa Yên Thế/Hoàng Hoa Thám||khởi nghĩa Hương Khê/Phan Đình Phùng||kháng chiến chống Pháp ở Gò Công/Trương Định||trận đốt cháy tàu Hy Vọng trên sông Nhật Tảo/Nguyễn Trung Trực||phát động phong trào Cần vương/Tôn Thất Thuyết||khởi nghĩa Ba Đình/Phạm Bành, Đinh Công Tráng]
Q: Người lãnh đạo/gắn liền với {=x0} là
A: {=x1}
W: @x.1
T: {=x0} gắn liền với {=x1}.
E: {=x0}: {=x1}.
Q: {=x1} gắn liền với phong trào/sự kiện nào sau đây?
A: {=x0}
W: @x.0

# 10|1|Bài 4.|TH|Các tôn giáo lớn và nơi ra đời|mc
V: x=[Phật giáo/Ấn Độ||Hindu giáo (Ấn Độ giáo)/Ấn Độ||Nho giáo/Trung Quốc||Đạo giáo/Trung Quốc||Kitô giáo/vùng Pa-le-xtin (Tây Á)||Hồi giáo/bán đảo Ả Rập]
Q: {=x0} ra đời ở
A: {=x1}
W: Ấn Độ || Trung Quốc || vùng Pa-le-xtin (Tây Á) || bán đảo Ả Rập || Hy Lạp || Ai Cập
T: {=x0} ra đời ở {=x1}.
E: {=x0}: {=x1}.

# 10|4|Bài 10.|TH|Danh nhân văn hoá Đại Việt|mc
V: x=[Nguyễn Trãi/tác giả “Bình Ngô đại cáo”, “Quốc âm thi tập”||Lê Quý Đôn/nhà bác học, tác giả “Vân đài loại ngữ”||Lê Hữu Trác (Hải Thượng Lãn Ông)/danh y, tác giả “Hải Thượng y tông tâm lĩnh”||Tuệ Tĩnh/danh y, tác giả “Nam dược thần hiệu”||Lương Thế Vinh/nhà toán học, tác giả “Đại thành toán pháp”||Ngô Sĩ Liên/sử gia, biên soạn “Đại Việt sử kí toàn thư”||Chu Văn An/nhà giáo tiêu biểu thời Trần||Nguyễn Du/đại thi hào, tác giả “Truyện Kiều”]
Q: Đóng góp tiêu biểu của {=x0} là
A: {=x1}
W: @x.1
T: {=x0}: {=x1}.
E: {=x0}: {=x1}.
Q: Danh nhân gắn với “{=x1}” là
A: {=x0}
W: @x.0

# 10|4|Bài 9.|TH|Di sản thế giới ở Việt Nam
V: x=[Quần thể di tích Cố đô Huế/1993||Vịnh Hạ Long/1994||Đô thị cổ Hội An/1999||Khu đền tháp Mỹ Sơn/1999||Vườn quốc gia Phong Nha – Kẻ Bàng/2003||Khu trung tâm Hoàng thành Thăng Long/2010||Thành nhà Hồ/2011||Quần thể danh thắng Tràng An/2014]; dd=1..9
O: @x.1
Q: “{=x0}” được UNESCO ghi danh là Di sản thế giới vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: “{=x0}” được UNESCO ghi danh năm {=x1}.
E: {=x0}: {=x1}.

# 12|1|Bài 6.|TH|Tổng khởi nghĩa tháng Tám năm 1945|mc
V: x=[Hà Nội/19-8-1945||Huế/23-8-1945||Sài Gòn/25-8-1945||Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam (những nơi giành chính quyền sớm nhất)/18-8-1945||Đồng Nai Thượng, Hà Tiên (những nơi giành chính quyền muộn nhất)/28-8-1945]
Q: Khởi nghĩa giành chính quyền ở {=x0} thắng lợi ngày
A: {=x1}
W: @x.1
T: Khởi nghĩa giành chính quyền ở {=x0} thắng lợi ngày {=x1}.
E: {=x0}: {=x1}.

# 12|2|Bài 7.|TH|Các chiến dịch trong kháng chiến chống Pháp|mc
V: x=[chiến dịch Việt Bắc thu – đông/1947||chiến dịch Biên giới thu – đông/1950||chiến dịch Hoà Bình (đông – xuân)/1951||chiến dịch Tây Bắc/1952||chiến dịch Thượng Lào/1953||chiến dịch Điện Biên Phủ/1954]; dd=1..5
O: @x.1
Q: {=x0} diễn ra (bắt đầu) vào năm
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: {=x0} diễn ra (bắt đầu) năm {=x1}.
E: {=x0}: {=x1}.

# 12|0|Bài 5.|TH|Các tổ chức quốc tế và khu vực|mc
V: x=[Liên hợp quốc (UN)/1945||Tổ chức Hiệp ước Bắc Đại Tây Dương (NATO)/1949||Hiệp hội các quốc gia Đông Nam Á (ASEAN)/1967||Diễn đàn Hợp tác kinh tế châu Á – Thái Bình Dương (APEC)/1989||Liên minh châu Âu (EU)/1993||Tổ chức Thương mại Thế giới (WTO)/1995||Tổ chức Hiệp ước Vác-sa-va/1955]; dd=1..9
O: @x.1
Q: {=x0} được thành lập vào năm
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: {=x0} được thành lập năm {=x1}.
E: {=x0}: {=x1}.

# 11|2|Bài 6.|TH|Lãnh tụ phong trào giải phóng dân tộc ở Đông Nam Á|mc
V: x=[Xu-các-nô/In-đô-nê-xi-a||Hồ Chí Minh/Việt Nam||Xu-pha-nu-vông/Lào||Aung San/Mi-an-ma||Lý Quang Diệu/Xin-ga-po||Tun-cu Áp-đun Ra-man/Ma-lai-xi-a||Nô-rô-đôm Xi-ha-núc/Campuchia]
Q: {=x0} là nhà lãnh đạo tiêu biểu trong lịch sử của quốc gia nào?
A: {=x1}
W: @x.1
T: {=x0} là nhà lãnh đạo tiêu biểu của {=x1}.
E: {=x0}: {=x1}.
Q: Nhà lãnh đạo tiêu biểu trong lịch sử của {=x1} là
A: {=x0}
W: @x.0

# 12|4|Bài 12.|TH|Nội dung các hiệp định|mc
V: x=[Hiệp định Sơ bộ (6-3-1946)/Pháp công nhận Việt Nam là một quốc gia tự do, có chính phủ, nghị viện, quân đội và tài chính riêng||Tạm ước (14-9-1946)/Việt Nam nhân nhượng thêm cho Pháp một số quyền lợi về kinh tế, văn hoá ở Việt Nam||Hiệp định Giơ-ne-vơ (1954)/lấy vĩ tuyến 17 làm giới tuyến quân sự tạm thời||Hiệp định Pa-ri (1973)/Hoa Kỳ cam kết rút hết quân đội viễn chinh khỏi miền Nam Việt Nam]
Q: Nội dung tiêu biểu của {=x0} là
A: {=x1}
W: @x.1
E: {=x0}: {=x1}.

# 10|2|Bài 6.|TH|Mốc thời gian các phát minh trong cách mạng công nghiệp|mc
V: x=[Giêm Ha-gri-vơ chế tạo máy kéo sợi Gien-ni/1764||Giêm Oát hoàn thiện máy hơi nước/1784||Phun-tơn chế tạo tàu thuỷ chạy bằng hơi nước/1807||Xti-phen-xơn chế tạo đầu máy xe lửa/1814||Gra-ham Beo phát minh điện thoại/1876||Ê-đi-xơn chế tạo bóng đèn sợi đốt/1879||Anh em nhà Rai-tơ bay thử thành công máy bay có động cơ/1903||Hen-ri Pho áp dụng dây chuyền lắp ráp ô tô/1913||World Wide Web ra đời/1991]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 11|0|Bài 1.|TH|Mốc thời gian các cuộc cách mạng tư sản|mc
V: x=[Cách mạng Hà Lan bùng nổ/1566||Cách mạng tư sản Anh bùng nổ/1640||Chiến tranh giành độc lập ở Bắc Mỹ bùng nổ/1775||Tuyên ngôn Độc lập của Hoa Kỳ được công bố/1776||Cách mạng tư sản Pháp bùng nổ/1789||Cuộc Duy tân Minh Trị ở Nhật Bản bắt đầu/1868||Công xã Pa-ri được thành lập/1871]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 11|3|Bài 7.|TH|Mốc thời gian các cuộc khởi nghĩa và kháng chiến|mc
V: x=[Khởi nghĩa Hai Bà Trưng/40||Khởi nghĩa Bà Triệu/248||Khởi nghĩa Lý Bí/542||Chiến thắng Bạch Đằng của Ngô Quyền/938||Kháng chiến chống Tống thời Tiền Lê/981||Trận chiến trên phòng tuyến sông Như Nguyệt/1077||Chiến thắng Bạch Đằng thời Trần/1288||Lê Lợi dựng cờ khởi nghĩa Lam Sơn/1418||Chiến thắng Rạch Gầm – Xoài Mút/1785||Chiến thắng Ngọc Hồi – Đống Đa/1789]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 12|2|Bài 8.|TH|Mốc thời gian kháng chiến chống Mỹ, cứu nước|mc
V: x=[Phong trào Đồng khởi bùng nổ mạnh mẽ/1960||Chiến thắng Ấp Bắc/1963||Chiến thắng Vạn Tường/1965||Tổng tiến công và nổi dậy Xuân Mậu Thân/1968||Chiến thắng Đường 9 – Nam Lào/1971||Trận “Điện Biên Phủ trên không”/1972||Hiệp định Pa-ri được kí kết/1973||Đại thắng mùa Xuân, giải phóng hoàn toàn miền Nam/1975]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 12|0|Bài 3.|TH|Mốc thời gian thế giới nửa sau thế kỉ XX|mc
V: x=[Ấn Độ tuyên bố độc lập/1947||Nước Cộng hoà Nhân dân Trung Hoa ra đời/1949||Liên Xô phóng vệ tinh nhân tạo đầu tiên/1957||Ga-ga-rin bay vào vũ trụ/1961||Con người lần đầu đặt chân lên Mặt Trăng/1969||Bức tường Béc-lin sụp đổ/1989||Liên Xô tan rã/1991||Hồng Kông trở về với Trung Quốc/1997]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 12|5|Bài 14.|TH|Mốc thời gian cuộc đời Chủ tịch Hồ Chí Minh|mc
V: x=[Nguyễn Tất Thành ra đi tìm đường cứu nước/1911||Nguyễn Ái Quốc gửi Yêu sách của nhân dân An Nam tới Hội nghị Véc-xai/1919||Nguyễn Ái Quốc đọc Luận cương của Lê-nin và tìm thấy con đường cứu nước/1920||Hội Việt Nam Cách mạng Thanh niên được thành lập/1925||Hội nghị thành lập Đảng Cộng sản Việt Nam/1930||Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng/1941||Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập/1945||Chủ tịch Hồ Chí Minh từ trần/1969]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 10|4|Bài 10.|TH|Mốc thời gian văn minh Đại Việt|mc
V: x=[Lý Công Uẩn dời đô từ Hoa Lư ra Thăng Long/1010||Nhà Lý xây dựng Văn Miếu/1070||Nhà Lý mở khoa thi đầu tiên/1075||Ngô Sĩ Liên hoàn thành bộ Đại Việt sử kí toàn thư/1479||Nhà Lê sơ được thành lập/1428||Nhà Nguyễn được thành lập/1802||Thực dân Pháp nổ súng tấn công Đà Nẵng/1858]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 12|4|Bài 13.|TH|Mốc thời gian đối ngoại Việt Nam|mc
V: x=[Kí Hiệp định Sơ bộ với Pháp/1946||Kí Hiệp định Giơ-ne-vơ về Đông Dương/1954||Kí Hiệp định Pa-ri về Việt Nam/1973||Việt Nam trở thành thành viên Liên hợp quốc/1977||Việt Nam bình thường hoá quan hệ với Trung Quốc/1991||Việt Nam gia nhập ASEAN và bình thường hoá quan hệ với Hoa Kỳ/1995||Việt Nam đăng cai Hội nghị cấp cao APEC lần đầu tiên/2006||Việt Nam trở thành thành viên WTO/2007]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 11|5|Bài 13.|TH|Mốc thời gian về luật biển và Biển Đông|mc
V: x=[Liên hợp quốc thông qua Công ước Luật Biển (UNCLOS)/1982||Việt Nam phê chuẩn UNCLOS/1994||ASEAN và Trung Quốc kí Tuyên bố về ứng xử của các bên ở Biển Đông (DOC)/2002||Quốc hội Việt Nam thông qua Luật Biển Việt Nam/2012||UNCLOS chính thức có hiệu lực/1994||Việt Nam công bố đường cơ sở dùng để tính chiều rộng lãnh hải/1982]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 12|0|Bài 3.|TH|Mốc thời gian Chiến tranh lạnh|mc
V: x=[Học thuyết Tru-man ra đời/1947||NATO được thành lập/1949||Chiến tranh Triều Tiên bùng nổ/1950||Tổ chức Hiệp ước Vác-sa-va ra đời/1955||Khủng hoảng tên lửa Cu-ba/1962||Hội nghị Man-ta tuyên bố chấm dứt Chiến tranh lạnh/1989||Liên Xô tan rã/1991]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 12|1|Bài 6.|TH|Mốc thời gian chuẩn bị Cách mạng tháng Tám|mc
V: x=[Khởi nghĩa Bắc Sơn/1940||Mặt trận Việt Minh được thành lập/1941||Đội Việt Nam Tuyên truyền Giải phóng quân được thành lập/1944||Cách mạng tháng Tám thành công/1945||Đảng Cộng sản Đông Dương đề ra chủ trương đặt nhiệm vụ giải phóng dân tộc lên hàng đầu (Hội nghị Trung ương 6)/1939]; dd=1..9
O: @x.1
Q: Sự kiện “{=x0}” diễn ra vào năm nào?
A: =x1
W: x1+dd; x1-dd; x1+2*dd; x1-3*dd
T: Sự kiện “{=x0}” diễn ra năm {=x1}.
E: {=x0}: năm {=x1}.

# 11|0|Bài 2.|TH|Nhân vật lịch sử thế giới thời cận đại|mc
V: x=[Rút-xô/tác phẩm “Khế ước xã hội”||Mông-te-xki-ơ/tác phẩm “Tinh thần pháp luật”, tư tưởng tam quyền phân lập||Vôn-te/nhà Khai sáng phê phán Giáo hội và chế độ phong kiến||Gióoc-giơ Oa-sinh-tơn/Tổng thống đầu tiên của Hợp chúng quốc Hoa Kỳ||Na-pô-lê-ông Bô-na-pác/ban hành Bộ luật Dân sự (1804) ở Pháp||Thiên hoàng Minh Trị/tiến hành cuộc Duy tân ở Nhật Bản (1868)||C. Mác và Ph. Ăng-ghen/soạn thảo “Tuyên ngôn của Đảng Cộng sản” (1848)||V. I. Lê-nin/lãnh đạo Cách mạng tháng Mười Nga (1917)]
Q: Nhân vật {=x0} gắn với
A: {=x1}
W: @x.1
T: {=x0}: {=x1}.
E: {=x0}: {=x1}.
Q: Nhân vật lịch sử gắn với “{=x1}” là
A: {=x0}
W: @x.0

# 10|1|Bài 5.|TH|Văn minh Hy Lạp – La Mã cổ đại
I: Xét các nhận định về văn minh Hy Lạp – La Mã cổ đại.
S!: Thế vận hội Ô-lim-píc có nguồn gốc từ Hy Lạp cổ đại.
S!: Bảng chữ cái La-tinh là cơ sở của chữ viết nhiều nước ngày nay.
S?: Kim tự tháp là công trình tiêu biểu của văn minh Hy Lạp.
S!: Đền Pác-tê-nông là công trình kiến trúc tiêu biểu của Hy Lạp cổ đại.
S!: Nhiều định lí toán học mang tên các nhà khoa học Hy Lạp như Py-ta-go, Ta-lét.
S?: Văn minh La Mã cổ đại ra đời ở lưu vực sông Nin.
S!: Đấu trường Cô-li-dê là công trình tiêu biểu của La Mã cổ đại.
S!: Luật pháp La Mã có ảnh hưởng đến hệ thống pháp luật của nhiều nước châu Âu.

# 12|3|Bài 11.|TH|Thành tựu và bài học của công cuộc Đổi mới
I: Xét các nhận định về thành tựu và bài học của công cuộc Đổi mới.
S!: Đổi mới giúp Việt Nam thoát khỏi khủng hoảng kinh tế – xã hội.
S!: Việt Nam trở thành một trong những nước xuất khẩu nông sản hàng đầu thế giới.
S?: Sau Đổi mới, Việt Nam vẫn thiếu lương thực, phải nhập khẩu gạo trong nhiều năm liền.
S!: Đời sống vật chất và tinh thần của nhân dân được cải thiện rõ rệt.
S!: Một bài học quan trọng là luôn quán triệt quan điểm “dân là gốc”.
S?: Đổi mới chỉ tập trung vào lĩnh vực văn hoá, không đổi mới kinh tế.
S!: Hội nhập quốc tế sâu rộng là một thành tựu của công cuộc Đổi mới.

# 11|1|Bài 4.|TH|Chủ nghĩa xã hội từ 1991 đến nay
I: Xét các nhận định về chủ nghĩa xã hội từ năm 1991 đến nay.
S!: Sau khi Liên Xô tan rã, chủ nghĩa xã hội tiếp tục được xây dựng ở Trung Quốc, Việt Nam, Lào, Cu-ba.
S!: Việt Nam tiến hành công cuộc Đổi mới từ năm 1986.
S?: Lào bắt đầu công cuộc đổi mới sau năm 2010.
S!: Lào tiến hành công cuộc đổi mới từ năm 1986.
S!: Cu-ba kiên trì con đường xã hội chủ nghĩa dù bị bao vây cấm vận.
S?: Trung Quốc đã từ bỏ con đường xã hội chủ nghĩa sau năm 1991.
S!: Trung Quốc trở thành nền kinh tế lớn thứ hai thế giới.

# 12|4|Bài 12.|TH|Đối ngoại thời kì kháng chiến
I: Xét các nhận định về hoạt động đối ngoại của Việt Nam (1945 – 1975).
S!: Hiệp định Sơ bộ (6-3-1946) là sách lược “hoà để tiến”.
S!: Năm 1950, Trung Quốc, Liên Xô và các nước dân chủ nhân dân lần lượt công nhận và đặt quan hệ ngoại giao với Việt Nam Dân chủ Cộng hoà.
S?: Hội nghị Giơ-ne-vơ năm 1954 bàn về việc chấm dứt chiến tranh ở Triều Tiên và Việt Nam, chỉ có Pháp và Việt Nam tham dự.
S!: Cuộc đấu tranh ngoại giao tại Hội nghị Pa-ri kéo dài từ năm 1968 đến năm 1973.
S!: Phong trào phản đối chiến tranh của nhân dân thế giới ủng hộ cuộc kháng chiến của Việt Nam.
S?: Hiệp định Pa-ri được kí kết năm 1975.
S!: Mặt trận ngoại giao góp phần quan trọng vào thắng lợi của cuộc kháng chiến.
`,
gdktpl: String.raw`
# 10|2|Bài 6.|TH|Thuế giá trị gia tăng
V: p=10..5000:10; t=[5,8,10]; s=[điện thoại||máy tính xách tay||quần áo||đồ gia dụng||vé xem phim||xe đạp]
Q: Một {=s} có giá chưa thuế {=p} nghìn đồng, chịu thuế giá trị gia tăng (VAT) {=t}% (giả định). Giá người tiêu dùng phải thanh toán là bao nhiêu nghìn đồng?
A: =p*(1+t/100)||nghìn đồng
W: p*t/100; p*(1-t/100); p+t
E: $ {=p}\cdot(1+{=t/100})={=p*(1+t/100)}$ nghìn đồng.
Q: Một {=s} được bán với giá đã gồm thuế VAT {=t}% là {=r(p*(1+t/100),2)} nghìn đồng. Số tiền thuế VAT trong giá bán là bao nhiêu nghìn đồng (làm tròn hàng phần trăm)?
A: =r(p*(1+t/100),2)-r(p*(1+t/100),2)/(1+t/100)|2|nghìn đồng
W: r(p*(1+t/100),2)*t/100; r(p*(1+t/100),2)/(1+t/100); p*t/1000
E: Giá chưa thuế $=\dfrac{ {=r(p*(1+t/100),2)}}{ {=1+t/100}}={=p}$; thuế $={=r(p*t/100,2)}$ nghìn đồng.
I: Hàng hoá có giá chưa thuế {=p} nghìn đồng, thuế suất VAT {=t}% (giả định).
S: Tiền thuế VAT là {#p*t/100} nghìn đồng.
S: Giá thanh toán là {#p*(1+t/100)} nghìn đồng.
S!: Thuế giá trị gia tăng là thuế gián thu.
S?: Người bán hàng là người chịu thuế VAT cuối cùng.

# 10|3|Bài 9.|VD|Vay ngân hàng – lãi đơn và lãi kép
V: P=10..500:10; r=[5,6,7,8,9,10,11,12]; n=2..6
Q: Anh A vay ngân hàng {=P} triệu đồng với lãi suất {=r}%/năm, trả cả gốc và lãi một lần sau {=n} năm theo hình thức lãi kép. Tổng số tiền phải trả là bao nhiêu triệu đồng (làm tròn hàng phần mười)?
A: =P*(1+r/100)**n|1|triệu đồng
W: P*(1+r*n/100); P*r/100*n; P*(1+r/100)**(n+1)
E: $T=P(1+r)^n={=P}\cdot{=1+r/100}^{ {=n}}\approx{=P*(1+r/100)**n|1}$ triệu đồng.
Q: Chị B gửi tiết kiệm {=P} triệu đồng, lãi suất {=r}%/năm theo hình thức lãi đơn (không rút lãi). Sau {=n} năm, tổng số tiền lãi là bao nhiêu triệu đồng?
A: =P*r/100*n|1|triệu đồng
W: P*(1+r/100)**n-P; P*r/100; P*(1+r*n/100)
E: Lãi đơn $=P\cdot r\cdot n={=P}\cdot{=r/100}\cdot{=n}={=P*r/100*n|1}$ triệu đồng.
I: Vay {=P} triệu đồng, lãi suất {=r}%/năm trong {=n} năm.
S: Theo lãi đơn, tổng số tiền phải trả là {#P*(1+r*n/100)|1} triệu đồng.
S: Theo lãi kép, tổng số tiền phải trả là {#P*(1+r/100)**n|1} triệu đồng.
S: Tiền lãi năm đầu tiên là {#P*r/100|1} triệu đồng.
S!: Với cùng lãi suất và kì hạn trên 1 năm, lãi kép cho tổng tiền lớn hơn lãi đơn.

# 10|3|Bài 10.|VD|Mua trả góp
V: P=5..40:1; d=[0,10,20,30,40]; n=[6,9,12,18,24]; r=[0.8,1,1.2,1.5,2]
Q: Mua một chiếc máy tính giá {=P} triệu đồng theo hình thức trả góp: trả trước {=d}%, số còn lại trả trong {=n} tháng với lãi suất {=r}%/tháng tính trên số tiền vay ban đầu (lãi phẳng). Tổng số tiền người mua phải trả là bao nhiêu triệu đồng (làm tròn hàng phần trăm)?
A: =P*d/100+P*(1-d/100)*(1+r/100*n)|2|triệu đồng
W: P*(1+r/100*n); P; P*(1-d/100)*(1+r/100*n)
E: Vay {=P*(1-d/100)} triệu; lãi {=r(P*(1-d/100)*r/100*n,2)} triệu; tổng $\approx{=P*d/100+P*(1-d/100)*(1+r/100*n)|2}$ triệu đồng.
I: Mua máy tính {=P} triệu đồng: trả trước {=d}%, còn lại trả góp {=n} tháng, lãi phẳng {=r}%/tháng.
S: Số tiền vay là {#P*(1-d/100)|2} triệu đồng.
S: Mỗi tháng phải trả {#P*(1-d/100)*(1+r/100*n)/n|2} triệu đồng.
S: Tổng tiền lãi phải trả là {#P*(1-d/100)*r/100*n|2} triệu đồng.
S!: Trước khi mua trả góp cần tính tổng chi phí và khả năng chi trả của bản thân.

# 10|2|Bài 5.|TH|Cân đối ngân sách nhà nước
V: T=1500..2200:50; G=1600..2400:50
?: G>T
Q: Giả sử trong một năm, tổng thu ngân sách nhà nước là {=T} nghìn tỉ đồng, tổng chi là {=G} nghìn tỉ đồng. Mức bội chi ngân sách là bao nhiêu nghìn tỉ đồng?
A: =G-T||nghìn tỉ đồng
W: T+G; (G-T)/2; G
E: Bội chi = chi − thu $={=G}-{=T}={=G-T}$ nghìn tỉ đồng.
I: Tổng thu ngân sách {=T} nghìn tỉ đồng, tổng chi {=G} nghìn tỉ đồng (giả định).
S: Ngân sách bội chi {#G-T} nghìn tỉ đồng.
S: Tỉ lệ bội chi so với tổng thu là {#(G-T)/T*100|1}%.
S!: Bội chi ngân sách có thể được bù đắp bằng vay trong nước và vay nước ngoài.
S?: Ngân sách nhà nước bội chi khi tổng thu lớn hơn tổng chi.

# 11|1|Bài 3.|VD|Lạm phát và chỉ số giá
V: a=100..120:0.5; g=1..15:0.5; b=r(a*(1+g/100),1)
Q: Chỉ số giá tiêu dùng (CPI) năm trước là {=a}, năm nay là {=b}. Tỉ lệ lạm phát năm nay là bao nhiêu % (làm tròn hàng phần mười)?
A: =(b-a)/a*100|1|%
W: b-a+0.3; (b-a)/b*100+0.2; b/a*100
E: $\dfrac{ {=b}-{=a}}{ {=a}}\cdot100\%\approx{=(b-a)/a*100|1}$%.
V: L=[5,8,10,15,20]
Q: Tỉ lệ lạm phát một năm là {=g}%. Thu nhập danh nghĩa không đổi {=L} triệu đồng/tháng thì sức mua thực tế tương đương bao nhiêu triệu đồng so với năm trước (làm tròn hàng phần trăm)?
A: =L/(1+g/100)|2|triệu đồng
W: L*(1+g/100); L*(1-g); L-g
E: Sức mua thực tế $=\dfrac{ {=L}}{ {=1+g/100}}\approx{=L/(1+g/100)|2}$ triệu đồng.
I: CPI năm trước {=a}, năm nay {=b}.
S: Tỉ lệ lạm phát là {#(b-a)/a*100|1}%.
S!: {=g<10?'Đây là mức lạm phát vừa phải (dưới 10%/năm).':'Đây là mức lạm phát phi mã (từ 10%/năm trở lên).'}
S!: Lạm phát làm giảm sức mua của đồng tiền.
S?: Lạm phát cao luôn có lợi cho người có thu nhập cố định.

# 11|1|Bài 4.|TH|Tỉ lệ thất nghiệp
V: L=10..60:0.5; u=0.3..3:0.1
Q: Lực lượng lao động của một quốc gia là {=L} triệu người, trong đó {=u} triệu người thất nghiệp (giả định). Tỉ lệ thất nghiệp là bao nhiêu % (làm tròn hàng phần trăm)?
A: =u/L*100|2|%
W: u/(L-u)*100; L/u; u/L*10
E: $\dfrac{ {=u}}{ {=L}}\cdot100\%\approx{=u/L*100|2}$%.
I: Lực lượng lao động {=L} triệu người, {=u} triệu người thất nghiệp (giả định).
S: Tỉ lệ thất nghiệp là {#u/L*100|2}%.
S: Số người có việc làm là {#L-u|1} triệu người.
S!: Thất nghiệp tạm thời xảy ra khi người lao động chuyển đổi công việc.
S?: Người không có nhu cầu làm việc cũng được tính là người thất nghiệp.

# 11|0|Bài 2.|VD|Giá cả thị trường – cung và cầu
V: a=100..240; b=2..6; c=5..30; d=1..5
?: (a-c)%(b+d)===0 && (a-c)/(b+d)>0
Q: Trên thị trường một loại nông sản, lượng cầu $Q_D={=a}-{=b}P$ và lượng cung $Q_S={=c}+{=d}P$ (P: nghìn đồng/kg; Q: tấn). Giá cân bằng thị trường là bao nhiêu nghìn đồng/kg?
A: =(a-c)/(b+d)||nghìn đồng/kg
W: (a+c)/(b+d); a/b; (a-c)/(b+d)+2
E: $Q_D=Q_S\Leftrightarrow{=a}-{=b}P={=c}+{=d}P\Rightarrow P={=(a-c)/(b+d)}$.
Q: Với lượng cầu $Q_D={=a}-{=b}P$ và lượng cung $Q_S={=c}+{=d}P$, lượng hàng hoá giao dịch tại điểm cân bằng là bao nhiêu tấn?
A: =a-b*(a-c)/(b+d)||tấn
W: c+b*(a-c)/(b+d); a-c; (a+c)/2
E: $Q^*={=a}-{=b}\cdot{=(a-c)/(b+d)}={=a-b*(a-c)/(b+d)}$ tấn.
I: Thị trường có $Q_D={=a}-{=b}P$ và $Q_S={=c}+{=d}P$.
S: Giá cân bằng là {#(a-c)/(b+d)} nghìn đồng/kg.
S: Lượng cân bằng là {#a-b*(a-c)/(b+d)} tấn.
S!: Khi giá cao hơn giá cân bằng, lượng cung lớn hơn lượng cầu (dư thừa hàng hoá).
S?: Khi giá thấp hơn giá cân bằng, thị trường dư thừa hàng hoá.

# 11|3|Bài 7.|VD|Điểm hoà vốn của dự án kinh doanh
V: F=[10,15,20,30,40,50,80,100]; p=[20,25,30,35,40,45,50,60]; v=[8,10,12,15,18,20]; s=[quán cà phê||tiệm bánh||cửa hàng trà sữa||xưởng in áo||quầy nước mía]
?: p>v+5
Q: Một {=s} có chi phí cố định {=F} triệu đồng/tháng, giá bán trung bình {=p} nghìn đồng/sản phẩm, chi phí biến đổi {=v} nghìn đồng/sản phẩm. Mỗi tháng cần bán tối thiểu bao nhiêu sản phẩm để hoà vốn?
A: =ceil(F*1000/(p-v))||sản phẩm
W: ceil(F*1000/p); ceil(F*1000/v); ceil(F*100/(p-v))
E: Lãi mỗi sản phẩm {=p-v} nghìn đồng; số sản phẩm hoà vốn $=\left\lceil\dfrac{ {=F*1000}}{ {=p-v}}\right\rceil={=ceil(F*1000/(p-v))}$.
I: {=s} có chi phí cố định {=F} triệu đồng/tháng, giá bán {=p} nghìn đồng, chi phí biến đổi {=v} nghìn đồng/sản phẩm.
S: Lợi nhuận gộp mỗi sản phẩm là {#p-v} nghìn đồng.
S: Số sản phẩm cần bán để hoà vốn là {#ceil(F*1000/(p-v))}.
S: Nếu bán {=ceil(F*1000/(p-v))+500} sản phẩm thì lợi nhuận khoảng {#r((ceil(F*1000/(p-v))+500)*(p-v)/1000-F,2)} triệu đồng.
S!: Phân tích điểm hoà vốn giúp đánh giá tính khả thi của ý tưởng kinh doanh.

# 12|0|Bài 1.|TH|Tăng trưởng kinh tế và HDI
V: a=200..500:5; g=1..9:0.5; b=r(a*(1+g/100),1)
Q: GDP của một quốc gia năm 2023 là {=a} tỉ USD, năm 2024 là {=b} tỉ USD (giả định). Tốc độ tăng trưởng kinh tế năm 2024 là bao nhiêu % (làm tròn hàng phần mười)?
A: =(b-a)/a*100|1|%
W: (b-a)/b*100+0.3; b/a*100; b-a
E: $\dfrac{ {=b}-{=a}}{ {=a}}\cdot100\%\approx{=(b-a)/a*100|1}$%.
V: h=0.6..0.95:0.01; e=0.5..0.9:0.01; i=0.5..0.9:0.01
Q: Chỉ số phát triển con người HDI được tính bằng trung bình nhân của ba chỉ số: sức khoẻ ({=h}), giáo dục ({=e}) và thu nhập ({=i}). HDI là (làm tròn hàng phần nghìn)
A: =(h*e*i)**(1/3)|3
W: (h+e+i)/3+0.01; h*e*i; sqrt(h*e*i)
E: $HDI=\sqrt[3]{ {=h}\cdot{=e}\cdot{=i}}\approx{=(h*e*i)**(1/3)|3}$.
I: Ba chỉ số thành phần của HDI: sức khoẻ {=h}, giáo dục {=e}, thu nhập {=i}.
S: HDI là {#(h*e*i)**(1/3)|3}.
S!: HDI phản ánh sự phát triển con người trên ba khía cạnh: sức khoẻ, giáo dục và thu nhập.
S?: Tăng trưởng kinh tế cao luôn đồng nghĩa với phát triển bền vững.
S!: Phát triển kinh tế bao gồm tăng trưởng kinh tế gắn với tiến bộ xã hội và bảo vệ môi trường.

# 12|1|Bài 2.|TH|Tỉ giá hối đoái
V: x=[USD/25400||EUR/27500||JPY/170||KRW/18.5||CNY/3500||THB/720||SGD/18900||AUD/16500]; a=5..2000:5
Q: Giả sử tỉ giá 1 {=x0} = {=x1} đồng. Đổi {=a} {=x0} được bao nhiêu nghìn đồng (làm tròn hàng đơn vị)?
A: =a*x1/1000|0|nghìn đồng
W: a*x1; a/x1*1000; a*x1/100
E: $ {=a}\cdot{=x1}={=a*x1}$ đồng $\approx{=a*x1/1000|0}$ nghìn đồng.
V: M=1..100
Q: Giả sử tỉ giá 1 {=x0} = {=x1} đồng. Với {=M} triệu đồng, đổi được bao nhiêu {=x0} (làm tròn hàng đơn vị)?
A: =M*1e6/x1|0|{=x0}
W: M*1e6*x1/1e9; M*1000/x1; M/x1
E: $\dfrac{ {=M}\cdot10^6}{ {=x1}}\approx{=M*1e6/x1|0}$ {=x0}.

# 12|2|Bài 3.|TH|Đóng bảo hiểm của người lao động
V: L=3..50:0.1
Q: Giả sử người lao động đóng bảo hiểm xã hội 8%, bảo hiểm y tế 1,5% và bảo hiểm thất nghiệp 1% trên mức lương đóng bảo hiểm {=L} triệu đồng/tháng. Tổng số tiền người lao động phải đóng mỗi tháng là bao nhiêu nghìn đồng?
A: =L*105||nghìn đồng
W: L*80; L*95; L*115
E: $(8\%+1{,}5\%+1\%)\cdot{=L}$ triệu $={=L*105}$ nghìn đồng.
I: Người lao động có mức lương đóng bảo hiểm {=L} triệu đồng/tháng; giả sử tỉ lệ đóng: BHXH 8%, BHYT 1,5%, BHTN 1%.
S: Tiền đóng bảo hiểm xã hội mỗi tháng là {#L*80} nghìn đồng.
S: Tiền đóng bảo hiểm y tế mỗi tháng là {#L*15} nghìn đồng.
S!: Bảo hiểm xã hội góp phần bảo đảm an sinh xã hội cho người lao động.
S?: Bảo hiểm thất nghiệp chi trả cho người lao động đang làm việc ổn định.

# 12|3|Bài 5.|TH|Lập kế hoạch tài chính cá nhân
V: I=3..60:0.1
Q: Theo quy tắc quản lí tài chính cá nhân 50/30/20 (50% nhu cầu thiết yếu, 30% mong muốn, 20% tiết kiệm – đầu tư), một người thu nhập {=I} triệu đồng/tháng nên dành bao nhiêu triệu đồng cho tiết kiệm – đầu tư?
A: =I*0.2||triệu đồng
W: I*0.3; I*0.5; I*0.02
E: $20\%\cdot{=I}={=I*0.2}$ triệu đồng.
V: G=[10,20,30,50,100]
Q: Một người thu nhập {=I} triệu đồng/tháng, tiết kiệm đều 20% thu nhập. Cần ít nhất bao nhiêu tháng để có {=G} triệu đồng (không tính lãi)?
A: =ceil(G/(I*0.2))||tháng
W: ceil(G/I); ceil(G/(I*0.3)); ceil(G/(I*0.5))
E: Mỗi tháng tiết kiệm {=I*0.2} triệu: $\left\lceil\dfrac{ {=G}}{ {=I*0.2}}\right\rceil={=ceil(G/(I*0.2))}$ tháng.
I: Một người thu nhập {=I} triệu đồng/tháng áp dụng quy tắc 50/30/20.
S: Khoản chi cho nhu cầu thiết yếu là {#I*0.5} triệu đồng/tháng.
S: Khoản chi cho mong muốn là {#I*0.3} triệu đồng/tháng.
S: Số tiền tiết kiệm được trong một năm là {#I*0.2*12} triệu đồng.
S!: Tiết kiệm đều đặn giúp tạo quỹ dự phòng cho các tình huống bất ngờ.

# 12|3|Bài 7.|TH|Thuế thu nhập doanh nghiệp
V: R=200..3000:50; C=100..2500:50
?: R>C
Q: Một doanh nghiệp có doanh thu {=R} triệu đồng, tổng chi phí hợp lí {=C} triệu đồng trong năm. Giả sử thuế suất thuế thu nhập doanh nghiệp là 20%, số thuế phải nộp là bao nhiêu triệu đồng?
A: =(R-C)*0.2||triệu đồng
W: R*0.2; (R-C)*0.1; C*0.2
E: Thu nhập chịu thuế {=R-C} triệu; thuế $=20\%\cdot{=R-C}={=(R-C)*0.2}$ triệu đồng.
I: Doanh nghiệp có doanh thu {=R} triệu đồng, chi phí hợp lí {=C} triệu đồng; thuế suất thuế TNDN giả định 20%.
S: Lợi nhuận trước thuế là {#R-C} triệu đồng.
S: Thuế TNDN phải nộp là {#(R-C)*0.2} triệu đồng.
S: Lợi nhuận sau thuế là {#(R-C)*0.8} triệu đồng.
S!: Thuế thu nhập doanh nghiệp là thuế trực thu.

# 10|4|Bài 12.|TH|Các hình thức thực hiện pháp luật|mc
V: x=[Công dân gửi đơn khiếu nại quyết định hành chính mà mình cho là trái pháp luật/sử dụng pháp luật||Người kinh doanh nộp thuế đầy đủ, đúng hạn/thi hành pháp luật||Học sinh không sử dụng, tàng trữ pháo nổ/tuân thủ pháp luật||Chủ tịch UBND xã ra quyết định xử phạt hành chính một trường hợp lấn chiếm vỉa hè/áp dụng pháp luật||Thanh niên đủ tuổi đi khám sức khoẻ nghĩa vụ quân sự theo lệnh gọi/thi hành pháp luật||Người tham gia giao thông không vượt đèn đỏ/tuân thủ pháp luật||Công dân đăng kí thành lập doanh nghiệp theo quy định/sử dụng pháp luật||Toà án nhân dân xét xử một vụ án dân sự/áp dụng pháp luật||Công dân đội mũ bảo hiểm khi đi xe máy/thi hành pháp luật||Người dân không vứt rác thải xuống sông/tuân thủ pháp luật]
Q: Tình huống: “{=x0}”. Đây là hình thức
A: {=x1}
W: sử dụng pháp luật || thi hành pháp luật || tuân thủ pháp luật || áp dụng pháp luật
T: Việc “{=x0}” là hình thức {=x1}.
E: {=x0}: {=x1}.

# 10|4|Bài 13.|TH|Vi phạm pháp luật và trách nhiệm pháp lí|mc
V: x=[Một người đi xe máy vượt đèn đỏ bị cảnh sát giao thông xử phạt/vi phạm hành chính||Một người trộm cắp tài sản có giá trị lớn bị khởi tố/vi phạm hình sự||Bên thuê nhà không trả tiền thuê đúng hạn theo hợp đồng/vi phạm dân sự||Một công chức thường xuyên đi làm muộn, vi phạm nội quy cơ quan/vi phạm kỉ luật||Cơ sở sản xuất xả nước thải chưa qua xử lí ra môi trường bị phạt tiền/vi phạm hành chính||Người mua hàng không thanh toán đủ tiền theo thoả thuận/vi phạm dân sự||Nhân viên tự ý bỏ việc nhiều ngày không có lí do/vi phạm kỉ luật||Một người cố ý gây thương tích nghiêm trọng cho người khác/vi phạm hình sự]
Q: Hành vi “{=x0}” thuộc loại
A: {=x1}
W: vi phạm hình sự || vi phạm hành chính || vi phạm dân sự || vi phạm kỉ luật
T: Hành vi “{=x0}” là {=x1}.
E: {=x0}: {=x1}.

# 10|5|Bài 14.|TH|Hiến pháp nước CHXHCN Việt Nam
I: Xét các nhận định về Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam.
S!: Hiến pháp là luật cơ bản, có hiệu lực pháp lí cao nhất.
S!: Quốc hội là cơ quan duy nhất có quyền lập hiến và lập pháp.
S?: Chính phủ là cơ quan có quyền lập hiến.
S!: Công dân đủ 18 tuổi trở lên có quyền bầu cử.
S!: Công dân đủ 21 tuổi trở lên có quyền ứng cử vào Quốc hội, Hội đồng nhân dân.
S?: Công dân đủ 16 tuổi có quyền bầu cử đại biểu Quốc hội.
S!: Bảo vệ Tổ quốc là nghĩa vụ thiêng liêng và quyền cao quý của công dân.
S?: Chủ tịch nước là cơ quan quyền lực nhà nước cao nhất.

# 11|4|Bài 10.|TH|Quyền bình đẳng
I: Xét các nhận định về quyền bình đẳng của công dân.
S!: Mọi doanh nghiệp đều bình đẳng trước pháp luật, không phân biệt thành phần kinh tế.
S!: Công dân có quyền tự do kinh doanh những ngành nghề mà pháp luật không cấm.
S?: Chỉ doanh nghiệp nhà nước mới có quyền xuất khẩu hàng hoá.
S!: Vợ, chồng bình đẳng với nhau trong việc sở hữu tài sản chung.
S?: Chỉ người chồng có quyền quyết định các công việc quan trọng trong gia đình.
S!: Lao động nam và lao động nữ được trả công ngang nhau khi làm công việc như nhau.
S!: Các dân tộc ở Việt Nam đều bình đẳng về chính trị, kinh tế, văn hoá, giáo dục.
S?: Công dân thuộc dân tộc thiểu số không được ứng cử đại biểu Quốc hội.

# 11|5|Bài 12.|TH|Quyền tự do cơ bản của công dân
I: Xét các nhận định về quyền tự do cơ bản của công dân.
S!: Không ai bị bắt nếu không có quyết định của Toà án, quyết định hoặc phê chuẩn của Viện kiểm sát, trừ trường hợp phạm tội quả tang.
S!: Công dân có quyền bất khả xâm phạm về chỗ ở.
S?: Bất kì ai cũng được tự ý khám xét chỗ ở của người khác khi nghi ngờ có đồ vật trộm cắp.
S!: Thư tín, điện thoại, điện tín của cá nhân được bảo đảm an toàn và bí mật.
S?: Học sinh được tự ý đọc tin nhắn trên điện thoại của bạn khi chưa được đồng ý.
S!: Công dân có quyền tự do ngôn luận, tự do báo chí, tiếp cận thông tin theo quy định của pháp luật.
S!: Công dân có quyền tự do tín ngưỡng, tôn giáo, theo hoặc không theo một tôn giáo nào.
S?: Quyền tự do ngôn luận cho phép xúc phạm danh dự người khác trên mạng xã hội.

# 12|5|Bài 16.|TH|Luật quốc tế về biển
I: Xét các nhận định về pháp luật quốc tế và Công ước Luật Biển 1982.
S!: Lãnh hải rộng 12 hải lí tính từ đường cơ sở.
S!: Vùng đặc quyền kinh tế rộng 200 hải lí tính từ đường cơ sở.
S?: Vùng tiếp giáp lãnh hải rộng 50 hải lí tính từ đường cơ sở.
S!: Vùng tiếp giáp lãnh hải rộng 24 hải lí tính từ đường cơ sở.
S?: Quốc gia ven biển có chủ quyền hoàn toàn đối với vùng đặc quyền kinh tế như lãnh thổ đất liền.
S!: Nội thuỷ là vùng nước phía trong đường cơ sở.
S!: Điều ước quốc tế là văn bản thoả thuận giữa các chủ thể của luật quốc tế.
S!: Tổ chức Thương mại Thế giới (WTO) hoạt động theo nguyên tắc không phân biệt đối xử.

# 11|3|Bài 6.|TH|Phân tích SWOT dự án kinh doanh|mc
V: x=[Cửa hàng có đội ngũ nhân viên giỏi ngoại ngữ/điểm mạnh (S)||Vốn kinh doanh ban đầu còn hạn chế/điểm yếu (W)||Lượng khách du lịch quốc tế đến địa phương tăng nhanh/cơ hội (O)||Xuất hiện nhiều đối thủ cạnh tranh mới cùng khu vực/thách thức (T)||Sản phẩm có công thức độc quyền/điểm mạnh (S)||Chủ cửa hàng chưa có kinh nghiệm quản lí/điểm yếu (W)||Nhà nước có chính sách hỗ trợ khởi nghiệp/cơ hội (O)||Giá nguyên liệu nhập khẩu tăng mạnh/thách thức (T)]
Q: Khi phân tích SWOT cho dự án kinh doanh, yếu tố “{=x0}” thuộc nhóm
A: {=x1}
W: điểm mạnh (S) || điểm yếu (W) || cơ hội (O) || thách thức (T)
T: Yếu tố “{=x0}” thuộc nhóm {=x1}.
E: {=x0}: {=x1}.

# 10|0|Bài 2.|TH|Các chủ thể của nền kinh tế|mc
V: x=[Hộ gia đình mua thực phẩm tại chợ/chủ thể tiêu dùng||Công ty may sản xuất áo xuất khẩu/chủ thể sản xuất||Ngân hàng cho doanh nghiệp vay vốn/chủ thể trung gian||Nhà nước ban hành chính sách thuế/chủ thể nhà nước||Sàn thương mại điện tử kết nối người bán và người mua/chủ thể trung gian||Nông dân trồng lúa bán ra thị trường/chủ thể sản xuất||Sinh viên mua máy tính để học tập/chủ thể tiêu dùng||Nhà nước đầu tư xây dựng đường cao tốc/chủ thể nhà nước]
Q: Trong nền kinh tế, “{=x0}” thể hiện vai trò của
A: {=x1}
W: chủ thể sản xuất || chủ thể tiêu dùng || chủ thể trung gian || chủ thể nhà nước
T: “{=x0}” thể hiện vai trò của {=x1}.
E: {=x0}: {=x1}.

# 12|4|Bài 9.|TH|Quyền và nghĩa vụ công dân trong kinh doanh, nộp thuế|mc
V: x=[Doanh nghiệp kê khai và nộp thuế đầy đủ, đúng hạn/thực hiện nghĩa vụ nộp thuế||Hộ kinh doanh tự ý bán hàng giả, hàng kém chất lượng/vi phạm quyền lợi người tiêu dùng||Công dân đăng kí kinh doanh ngành nghề pháp luật không cấm/thực hiện quyền tự do kinh doanh||Doanh nghiệp xả chất thải chưa xử lí ra môi trường/vi phạm nghĩa vụ bảo vệ môi trường||Cửa hàng niêm yết giá công khai, rõ ràng/thực hiện nghĩa vụ trong kinh doanh||Công ty trốn thuế bằng cách lập hoá đơn khống/vi phạm nghĩa vụ nộp thuế]
Q: Hành vi “{=x0}” là
A: {=x1}
W: @x.1
T: Hành vi “{=x0}” là {=x1}.
E: {=x0}: {=x1}.

# 12|4|Bài 11.|TH|Quyền và nghĩa vụ học tập, bảo vệ sức khoẻ
I: Xét các nhận định về quyền và nghĩa vụ của công dân.
S!: Công dân có quyền và nghĩa vụ học tập.
S!: Công dân có quyền được bảo vệ, chăm sóc sức khoẻ.
S?: Chỉ người có thu nhập cao mới có quyền được học tập.
S!: Hút thuốc lá nơi công cộng bị pháp luật cấm.
S!: Công dân có nghĩa vụ bảo vệ di sản văn hoá.
S?: Công dân có quyền tự ý khai thác khoáng sản tại các di tích lịch sử.
S!: Bạo lực học đường là hành vi vi phạm pháp luật và cần bị ngăn chặn.

# 11|2|Bài 5.|TH|Thị trường lao động và việc làm
V: L=100..500:10; d=50..300:10
Q: Một khu công nghiệp có nhu cầu tuyển {=L} lao động kĩ thuật, trong khi chỉ có {=d} người đủ điều kiện ứng tuyển (giả định). Số lao động còn thiếu so với nhu cầu là
?: L>d
A: =L-d||người
W: L+d; d; L/d
E: {=L} − {=d} = {=L-d} người.
I: Xét các nhận định về thị trường lao động và việc làm.
S!: Thị trường lao động là nơi diễn ra sự thoả thuận giữa người lao động và người sử dụng lao động.
S!: Lao động có kĩ năng số, ngoại ngữ ngày càng được thị trường ưa chuộng.
S?: Mọi công việc trong tương lai đều không cần đào tạo nghề.
S!: Học sinh cần định hướng nghề nghiệp dựa trên năng lực, sở thích và nhu cầu xã hội.

# 10|1|Bài 4.|VD|Giá cả và doanh thu
V: p=10..200:5; q=100..2000:50; k=5..30:5
Q: Một cửa hàng bán {=q} sản phẩm với giá {=p} nghìn đồng/sản phẩm. Nếu giảm giá {=k}% thì lượng bán tăng 20%. Doanh thu sau khi giảm giá là bao nhiêu nghìn đồng?
A: =p*(1-k/100)*q*1.2||nghìn đồng
W: p*q; p*(1-k/100)*q; p*q*1.2
E: Giá mới {=p*(1-k/100)}; lượng bán {=q*1.2}; doanh thu $={=p*(1-k/100)}\cdot{=q*1.2}={=p*(1-k/100)*q*1.2}$ nghìn đồng.
I: Cửa hàng bán {=q} sản phẩm giá {=p} nghìn đồng; giảm giá {=k}% thì lượng bán tăng 20%.
S: Doanh thu ban đầu là {#p*q} nghìn đồng.
S: Doanh thu sau giảm giá là {#p*(1-k/100)*q*1.2} nghìn đồng.
S!: {=p*(1-k/100)*q*1.2>p*q?'Doanh thu tăng sau khi giảm giá.':'Doanh thu không tăng sau khi giảm giá.'}
S!: Giá cả thị trường chịu tác động của quan hệ cung – cầu.

# 10|2|Bài 30.|VD|Thuế giá trị gia tăng trên hoá đơn
V: p=[200,350,480,600,750,900,1200,1500]; ts=[5,8,10]
Q: Một hoá đơn mua hàng có giá chưa thuế là {=p} nghìn đồng, thuế suất thuế giá trị gia tăng áp dụng là {=ts}%. Số tiền người mua phải thanh toán là bao nhiêu nghìn đồng?
A: =p*(1+ts/100)||nghìn đồng
W: p*ts/100; p*(1-ts/100); p+ts
E: Tiền thuế: $ {=p}\cdot{=ts}\%={=p*ts/100}$; tổng thanh toán: $ {=p}+{=p*ts/100}={=p*(1+ts/100)}$ nghìn đồng.
I: Hoá đơn mua hàng có giá chưa thuế {=p} nghìn đồng, thuế suất thuế giá trị gia tăng {=ts}%.
S: Tiền thuế giá trị gia tăng là {#p*ts/100} nghìn đồng.
S: Tổng số tiền người mua phải thanh toán là {#p*(1+ts/100)} nghìn đồng.
S!: Thuế giá trị gia tăng là thuế gián thu.
S?: Người bán là người chịu thuế giá trị gia tăng cuối cùng.

# 10,11,12|3|Bài 31.|TH|Các hình thức thực hiện pháp luật|mc
V: x=[Người tham gia giao thông không vượt đèn đỏ/tuân thủ pháp luật||Doanh nghiệp kê khai và nộp thuế đầy đủ, đúng hạn/thi hành pháp luật||Công dân gửi đơn khiếu nại khi cho rằng quyết định hành chính xâm phạm quyền lợi hợp pháp của mình/sử dụng pháp luật||Chủ tịch Uỷ ban nhân dân xã ra quyết định xử phạt vi phạm hành chính đối với người vi phạm/áp dụng pháp luật||Thanh niên đủ điều kiện chấp hành lệnh gọi nhập ngũ/thi hành pháp luật||Người dân không tàng trữ, buôn bán pháo nổ/tuân thủ pháp luật||Công dân đủ 18 tuổi đi bỏ phiếu bầu đại biểu Quốc hội/sử dụng pháp luật||Toà án nhân dân xét xử và tuyên án đối với bị cáo/áp dụng pháp luật||Người điều khiển xe máy đội mũ bảo hiểm khi tham gia giao thông/thi hành pháp luật||Công dân không sử dụng trái phép chất ma tuý/tuân thủ pháp luật||Tác giả đăng kí quyền tác giả đối với tác phẩm của mình/sử dụng pháp luật||Cơ quan đăng kí kinh doanh cấp giấy chứng nhận đăng kí doanh nghiệp cho công ty/áp dụng pháp luật||Người dân không tự ý chặt phá rừng/tuân thủ pháp luật||Công dân tố cáo hành vi tham nhũng với cơ quan có thẩm quyền/sử dụng pháp luật||Chủ cơ sở sản xuất xử lí chất thải đúng quy định trước khi thải ra môi trường/thi hành pháp luật||Cảnh sát giao thông lập biên bản xử phạt người vi phạm/áp dụng pháp luật]
Q: Tình huống “{=x0}” là biểu hiện của hình thức
A: {=x1}
W: @x.1
T: Tình huống “{=x0}” là biểu hiện của hình thức {=x1}.
E: {=x0} → {=x1}.

# 10,11,12|3|Bài 32.|TH|Phân loại vi phạm pháp luật|mc
V: x=[Người điều khiển xe máy vượt đèn đỏ/vi phạm hành chính||Người thuê nhà không trả tiền thuê đúng hạn như hợp đồng đã kí/vi phạm dân sự||Công chức thường xuyên đi làm muộn, vi phạm nội quy cơ quan/vi phạm kỉ luật||Xả rác bừa bãi nơi công cộng/vi phạm hành chính||Cướp giật tài sản của người đi đường/vi phạm hình sự||Hút thuốc lá trong khuôn viên trường học/vi phạm hành chính||Bên bán giao hàng không đúng chất lượng như hợp đồng đã thoả thuận/vi phạm dân sự||Người lao động tự ý bỏ việc nhiều ngày không có lí do chính đáng/vi phạm kỉ luật||Vận chuyển trái phép chất ma tuý/vi phạm hình sự||Kinh doanh thuộc diện phải đăng kí nhưng không đăng kí kinh doanh/vi phạm hành chính||Mượn xe của bạn nhưng không trả đúng hẹn như đã thoả thuận/vi phạm dân sự||Làm giả con dấu, tài liệu của cơ quan, tổ chức/vi phạm hình sự||Chở hàng cồng kềnh vượt quá kích thước giới hạn cho phép khi đi xe máy/vi phạm hành chính||Viên chức tự ý sử dụng tài sản của cơ quan vào việc riêng, vi phạm quy chế cơ quan/vi phạm kỉ luật]
Q: Hành vi “{=x0}” thuộc loại
A: {=x1}
W: @x.1
T: Hành vi “{=x0}” thuộc loại {=x1}.
E: {=x0} → {=x1}.

# 10,11,12|3|Bài 33.|VD|Nhận diện hành vi xâm phạm quyền công dân|mc
V: x=[Tự ý vào nhà người khác khi chưa được người đó đồng ý/quyền bất khả xâm phạm về chỗ ở||Đọc trộm tin nhắn, thư của người khác/quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín||Bắt giữ người không có căn cứ pháp luật/quyền bất khả xâm phạm về thân thể||Đăng tin bịa đặt, xúc phạm người khác trên mạng xã hội/quyền được pháp luật bảo hộ về danh dự, nhân phẩm, uy tín||Ngăn cản người khác phát biểu ý kiến tại cuộc họp tổ dân phố/quyền tự do ngôn luận||Không cho con gái tiếp tục đi học vì cho rằng con gái không cần học nhiều/quyền học tập||Ngăn cản người khác đi bỏ phiếu bầu cử đại biểu Hội đồng nhân dân/quyền bầu cử||Doanh nghiệp từ chối tuyển dụng lao động nữ chỉ vì lí do giới tính/quyền bình đẳng giới trong lao động||Tự ý khám xét chỗ ở của người khác khi không có quyết định của cơ quan có thẩm quyền/quyền bất khả xâm phạm về chỗ ở||Tự ý kiểm tra điện thoại, đọc tin nhắn riêng của bạn cùng lớp/quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín||Đánh người gây thương tích/quyền được pháp luật bảo hộ về tính mạng, sức khoẻ||Tự ý giam giữ người khác trong nhà vì nghi lấy trộm đồ/quyền bất khả xâm phạm về thân thể]
Q: Hành vi “{=x0}” xâm phạm
A: {=x1}
W: @x.1
T: Hành vi “{=x0}” xâm phạm {=x1}.
E: {=x0} → {=x1}.

# 11|1|Bài 30.|VD|Tỉ lệ lạm phát qua chỉ số giá tiêu dùng
V: c0=[100,104,108,110,115,120]; c1p=[2,3,3.5,4,5,6,8,12]
Q: Chỉ số giá tiêu dùng (CPI) của một nền kinh tế năm trước là {=c0}, năm nay là {=r(c0*(1+c1p/100),2)}. Tỉ lệ lạm phát năm nay là bao nhiêu % (làm tròn hàng phần mười)?
A: =(r(c0*(1+c1p/100),2)-c0)/c0*100|1|%
W: r(c0*(1+c1p/100),2)-c0; (r(c0*(1+c1p/100),2)-c0)/r(c0*(1+c1p/100),2)*100+1; (r(c0*(1+c1p/100),2)-c0)*10
E: Tỉ lệ lạm phát $=\dfrac{CPI_1-CPI_0}{CPI_0}\cdot100\%\approx{=(r(c0*(1+c1p/100),2)-c0)/c0*100|1}$%.
I: CPI năm trước là {=c0}, năm nay là {=r(c0*(1+c1p/100),2)}.
S: Tỉ lệ lạm phát năm nay khoảng {#(r(c0*(1+c1p/100),2)-c0)/c0*100|1}%.
S!: Lạm phát làm giảm sức mua của đồng tiền.
S?: Lạm phát là sự giảm liên tục của mức giá chung.
S: Chỉ số giá tiêu dùng năm nay tăng {#r(c0*(1+c1p/100),2)-c0|2} điểm so với năm trước.

# 12|0|Bài 30.|VD|Tốc độ tăng trưởng kinh tế
V: g0=[200,250,300,350,400,450,500]; tg=[3,4,5,5.5,6,6.5,7,8]
Q: GDP (theo giá so sánh) của một quốc gia năm trước là {=g0} tỉ USD, năm nay là {=r(g0*(1+tg/100),1)} tỉ USD. Tốc độ tăng trưởng kinh tế năm nay là bao nhiêu % (làm tròn hàng phần mười)?
A: =(r(g0*(1+tg/100),1)-g0)/g0*100|1|%
W: r(g0*(1+tg/100),1)-g0; (r(g0*(1+tg/100),1)-g0)/r(g0*(1+tg/100),1)*100+0.5; (r(g0*(1+tg/100),1)-g0)/10
E: Tốc độ tăng trưởng $=\dfrac{GDP_1-GDP_0}{GDP_0}\cdot100\%\approx{=(r(g0*(1+tg/100),1)-g0)/g0*100|1}$%.
I: GDP (giá so sánh) năm trước {=g0} tỉ USD, năm nay {=r(g0*(1+tg/100),1)} tỉ USD.
S: GDP năm nay tăng thêm {#r(g0*(1+tg/100),1)-g0|1} tỉ USD so với năm trước.
S: Tốc độ tăng trưởng kinh tế khoảng {#(r(g0*(1+tg/100),1)-g0)/g0*100|1}%.
S!: Tăng trưởng kinh tế là sự gia tăng về quy mô sản lượng của nền kinh tế trong một thời kì nhất định.
S?: Tăng trưởng kinh tế đồng nghĩa với phát triển kinh tế.
`,
tin: String.raw`
# 10|1|Bài 8.|TH|Thời gian tải tệp qua mạng
V: s=[10,25,50,100,250,500,700,1500,4000]; v=[5,10,20,50,100,200,300,500,1000]
Q: Tải một tệp dung lượng {=s} MB qua đường truyền có tốc độ ổn định {=v} Mbps (1 byte = 8 bit; 1 MB = 8 Mb). Thời gian tải là bao nhiêu giây (làm tròn hàng phần mười)?
A: =s*8/v|1|s
W: s/v; s*8*v/1000; s/(8*v)
E: $t=\dfrac{ {=s}\cdot8}{ {=v}}\approx{=s*8/v|1}$ s.
I: Tải tệp {=s} MB qua đường truyền ổn định {=v} Mbps (1 byte = 8 bit).
S: Dung lượng tệp tính theo megabit là {#s*8} Mb.
S: Thời gian tải là {#s*8/v|1} s.
S!: Tốc độ đường truyền thường được tính bằng bit/giây (bps).
S?: 1 byte bằng 10 bit.

# 10|0|Bài 3.|TH|Dung lượng lưu trữ ảnh
V: c=[8,16,32,64,128,256,512]; p=1..15:0.5
Q: Một thẻ nhớ {=c} GB (1 GB = 1024 MB) lưu được tối đa bao nhiêu ảnh, mỗi ảnh có dung lượng {=p} MB?
A: =floor(c*1024/p)||ảnh
W: floor(c*1000/p); floor(c*100/p); floor(c*1024*p/100)
E: $\left\lfloor\dfrac{ {=c}\cdot1024}{ {=p}}\right\rfloor={=floor(c*1024/p)}$ ảnh.

# 10|0|Bài 4.|VD|Dung lượng ảnh bitmap
V: w=[320,640,800,1024,1280,1600,1920,2560]; h=[240,480,600,720,768,900,1080,1440]; b=[1,8,16,24,32]
Q: Một ảnh bitmap kích thước {=w}×{=h} điểm ảnh, mỗi điểm ảnh mã hoá bằng {=b} bit (không nén). Dung lượng ảnh là bao nhiêu KB (1 KB = 1024 byte, làm tròn hàng đơn vị)?
A: =w*h*b/8/1024|0|KB
W: w*h*b/1024; w*h*b/8/1000+1; w*h/8/1024
E: $\dfrac{ {=w}\cdot{=h}\cdot{=b}}{8\cdot1024}\approx{=w*h*b/8/1024|0}$ KB.

# 10|0|Bài 4.|TH|Hệ thập lục phân
V: n=16..255
Q: Số {=n.toString(16).toUpperCase()} trong hệ thập lục phân (hexa) có giá trị trong hệ thập phân là
A: =n
W: n+16; n-1; n+10
E: {=n.toString(16).toUpperCase()}₁₆ = {=Math.floor(n/16)}·16 + {=n%16} = {=n}.
Q: Số thập phân {=n} được biểu diễn trong hệ nhị phân có bao nhiêu chữ số?
A: =n.toString(2).length
W: n.toString(2).length+1; n.toString(2).length-1; String(n).length*2
E: {=n} = {=n.toString(2)}₂ có {=n.toString(2).length} chữ số.

# 10|4|Bài 18.|TH|Python – vòng lặp for
V: a=0..5; b=8..30; s=[1,2,3]
F: code:s = 0 ¶ for i in range({=a}, {=b}, {=s}): ¶     s = s + i ¶ print(s)
Q: Kết quả in ra màn hình của đoạn chương trình Python trong hình là
A: =sumr(a,b,s)
W: sumr(a,b+s,s); sumr(a+s,b,s); cntr(a,b,s)
E: Vòng lặp cộng các giá trị i = {=a}, {=a+s}, … nhỏ hơn {=b}: tổng = {=sumr(a,b,s)}.
Q: Đoạn chương trình trong hình thực hiện thân vòng lặp bao nhiêu lần?
A: =cntr(a,b,s)
W: cntr(a,b,s)+1; cntr(a,b,s)-1; b-a
E: range({=a}, {=b}, {=s}) gồm {=cntr(a,b,s)} giá trị.

# 10|4|Bài 19.|TH|Python – vòng lặp while
V: n=100..99999
F: code:n = {=n} ¶ d = 0 ¶ while n > 0: ¶     n = n // 10 ¶     d = d + 1 ¶ print(d)
Q: Đoạn chương trình Python trong hình in ra giá trị nào?
A: =String(n).length
W: String(n).length+1; String(n).length-1; n%10
E: Mỗi lần lặp bỏ đi một chữ số cuối; {=n} có {=String(n).length} chữ số.
V: m=10..9999
F: code:n = {=m} ¶ s = 0 ¶ while n > 0: ¶     s = s + n % 10 ¶     n = n // 10 ¶ print(s)
Q: Đoạn chương trình Python trong hình in ra giá trị nào?
A: =String(m).split('').reduce((x,y)=>x+ +y,0)
W: m%10; String(m).length; String(m).split('').reduce((x,y)=>x+ +y,0)+1
E: Chương trình tính tổng các chữ số của {=m}: {=String(m).split('').join(' + ')} = {=String(m).split('').reduce((x,y)=>x+ +y,0)}.

# 10|4|Bài 21.|TH|Python – phép chia nguyên và chia dư
V: a=10..999; b=2..12
F: code:a = {=a} ¶ b = {=b} ¶ print(a // b + a % b)
Q: Đoạn chương trình trong hình in ra
A: =Math.floor(a/b)+a%b
W: Math.floor(a/b); a%b; Math.floor(a/b)+a%b+1
E: a // b = {=Math.floor(a/b)}, a % b = {=a%b}; tổng = {=Math.floor(a/b)+a%b}.

# 10|4|Bài 23.|TH|Python – danh sách (list)
V: a=1..30;b=1..30;c=1..30;d=1..30;e=1..30; k=-5..4
F: code:A = [{=a}, {=b}, {=c}, {=d}, {=e}] ¶ print(A[{=k}] * 2)
Q: Đoạn chương trình trong hình in ra
A: =[a,b,c,d,e][k<0?5+k:k]*2
W: [a,b,c,d,e][k<0?5+k:k]; [a,b,c,d,e][(k+6)%5]*2; [a,b,c,d,e][(k+4)%5]*2
E: A[{=k}] = {=[a,b,c,d,e][k<0?5+k:k]} (chỉ số âm đếm từ cuối danh sách); kết quả {=[a,b,c,d,e][k<0?5+k:k]*2}.
F: code:A = [{=a}, {=b}, {=c}, {=d}, {=e}] ¶ print(sum(A) - max(A))
Q: Đoạn chương trình trong hình in ra
A: =a+b+c+d+e-max(a,b,c,d,e)
W: a+b+c+d+e; max(a,b,c,d,e); a+b+c+d+e-min(a,b,c,d,e)
E: sum(A) = {=a+b+c+d+e}, max(A) = {=max(a,b,c,d,e)}; kết quả {=a+b+c+d+e-max(a,b,c,d,e)}.

# 10|4|Bài 25.|TH|Python – xâu kí tự
V: w=[VIETNAM||PYTHON||HANOI||SAIGON||ALGORITHM||COMPUTER||SCIENCE||MEKONG||HALONG||NETWORK]; i=0..2; j=3..6
F: code:s = "{=w}" ¶ print(s[{=i}:{=j}])
Q: Đoạn chương trình trong hình in ra
A: {=w.slice(i,j)}
W: {=w.slice(i,j+1)} || {=w.slice(i+1,j+1)} || {=w.slice(i,j-1)} || {=w.slice(i+1,j)}
E: s[{=i}:{=j}] lấy các kí tự từ chỉ số {=i} đến {=j-1}: {=w.slice(i,j)}.
F: code:s = "{=w}" ¶ print(len(s) + s.count("{=w[i]}"))
Q: Đoạn chương trình trong hình in ra
A: =w.length+w.split(w[i]).length-1
W: w.length; w.split(w[i]).length-1; w.length+1+w.split(w[i]).length
E: len(s) = {=w.length}; s.count("{=w[i]}") = {=w.split(w[i]).length-1}.

# 10|4|Bài 26.|TH|Python – hàm đệ quy
V: n=3..9
F: code:def f(n): ¶     if n <= 1: ¶         return 1 ¶     return n * f(n - 1) ¶ print(f({=n}))
Q: Đoạn chương trình trong hình in ra
A: =F(n)
W: F(n-1); F(n+1); n*n
E: f({=n}) = {=n}! = {=F(n)}.
V: m=3..12
F: code:def g(n): ¶     if n <= 2: ¶         return 1 ¶     return g(n - 1) + g(n - 2) ¶ print(g({=m}))
Q: Đoạn chương trình trong hình in ra
A: =[0,1,1,2,3,5,8,13,21,34,55,89,144][m]
W: [0,1,1,2,3,5,8,13,21,34,55,89,144,233][m+1]; [0,1,1,2,3,5,8,13,21,34,55,89,144][m-1]; 2*m
E: g là dãy Fibonacci: g({=m}) = {=[0,1,1,2,3,5,8,13,21,34,55,89,144][m]}.

# 11|2|Bài 20.|TH|Độ phức tạp – tìm kiếm nhị phân
V: n=10..200000:13
Q: Thuật toán tìm kiếm nhị phân trên một dãy đã sắp xếp gồm {=n} phần tử cần tối đa bao nhiêu lần so sánh với phần tử giữa?
A: =Math.floor(Math.log2(n))+1
W: n; Math.ceil(n/2); Math.floor(Math.log2(n))
E: Mỗi lần so sánh loại bỏ một nửa dãy: $\lfloor\log_2 {=n}\rfloor+1={=Math.floor(Math.log2(n))+1}$.
Q: Thuật toán tìm kiếm tuần tự trên dãy gồm {=n} phần tử cần tối đa bao nhiêu lần so sánh?
A: =n
W: Math.floor(Math.log2(n))+1; n/2; n-1
E: Trường hợp xấu nhất phải duyệt hết {=n} phần tử.
I: So sánh tìm kiếm tuần tự và tìm kiếm nhị phân trên dãy {=n} phần tử.
S: Tìm kiếm nhị phân cần tối đa {#Math.floor(Math.log2(n))+1} lần so sánh.
S: Tìm kiếm tuần tự cần tối đa {#n} lần so sánh.
S!: Tìm kiếm nhị phân chỉ áp dụng được cho dãy đã sắp xếp.
S?: Độ phức tạp của tìm kiếm nhị phân là O(n²).

# 11|2|Bài 21.|TH|Sắp xếp nổi bọt và chọn
V: n=5..300
Q: Thuật toán sắp xếp nổi bọt (bubble sort) không tối ưu thực hiện trên dãy {=n} phần tử cần bao nhiêu phép so sánh?
A: =n*(n-1)/2
W: n*n; n*(n+1)/2; n-1
E: $(n-1)+(n-2)+\dots+1=\dfrac{n(n-1)}{2}={=n*(n-1)/2}$.
I: Xét thuật toán sắp xếp nổi bọt (không tối ưu) trên dãy {=n} phần tử.
S: Số phép so sánh là {#n*(n-1)/2}.
S: Số lượt duyệt (vòng ngoài) là {#n-1}.
S!: Độ phức tạp thời gian của sắp xếp nổi bọt là O(n²).
S?: Sắp xếp nổi bọt luôn nhanh hơn sắp xếp nhanh (quick sort) với dữ liệu lớn.

# 11|1|Bài 12.|TH|Câu lệnh SQL|mc
V: x=[SELECT/truy xuất dữ liệu từ bảng||INSERT/thêm bản ghi mới vào bảng||UPDATE/cập nhật (sửa) dữ liệu trong bảng||DELETE/xoá bản ghi khỏi bảng||CREATE TABLE/tạo bảng mới||DROP TABLE/xoá bỏ toàn bộ bảng||ORDER BY/sắp xếp kết quả truy vấn||WHERE/lọc các bản ghi theo điều kiện]
Q: Trong SQL, {=x0} dùng để
A: {=x1}
W: @x.1
T: Trong SQL, {=x0} dùng để {=x1}.
E: {=x0}: {=x1}.
Q: Trong SQL, để {=x1} ta dùng
A: {=x0}
W: @x.0

# 11|1|Bài 11.|TH|Cơ sở dữ liệu quan hệ
I: Xét các nhận định về cơ sở dữ liệu quan hệ.
S!: Khoá chính (primary key) xác định duy nhất mỗi bản ghi trong bảng.
S?: Hai bản ghi trong cùng một bảng có thể có giá trị khoá chính giống nhau.
S!: Khoá ngoài dùng để liên kết dữ liệu giữa các bảng.
S!: Hệ quản trị cơ sở dữ liệu (như MySQL, SQLite) giúp tạo lập, cập nhật và khai thác cơ sở dữ liệu.
S?: Mỗi bảng trong cơ sở dữ liệu quan hệ chỉ được có một bản ghi.
S!: Truy vấn SELECT … WHERE … dùng để lọc các bản ghi thoả mãn điều kiện.
S?: Câu lệnh DELETE dùng để thêm bản ghi mới.
S!: Sao lưu cơ sở dữ liệu định kì giúp phòng tránh mất dữ liệu.

# 12|1|Bài 4.|TH|Địa chỉ IPv4 và mạng con
V: p=[8,16,20,22,23,24,25,26,27,28,29,30]
Q: Một mạng IPv4 có tiền tố /{=p}. Số địa chỉ có thể gán cho thiết bị (trừ địa chỉ mạng và địa chỉ quảng bá) là
A: =2**(32-p)-2
W: 2**(32-p); 2**(32-p)-1; 32-p
E: Số bit phần host: $32-{=p}={=32-p}$; số địa chỉ gán được: $2^{ {=32-p}}-2={=2**(32-p)-2}$.
I: Xét mạng IPv4 có tiền tố /{=p}.
S: Phần host có {#32-p} bit.
S: Số địa chỉ có thể gán cho thiết bị là {#2**(32-p)-2}.
S!: Địa chỉ IPv4 gồm 32 bit.
S?: Địa chỉ IPv6 gồm 64 bit.

# 12|3|Bài 7.|NB|Thẻ HTML|mc
V: x=[&lt;h1&gt;/tiêu đề cấp 1||&lt;p&gt;/đoạn văn||&lt;a&gt;/siêu liên kết||&lt;img&gt;/chèn ảnh||&lt;ul&gt;/danh sách không có thứ tự||&lt;ol&gt;/danh sách có thứ tự||&lt;table&gt;/bảng||&lt;br&gt;/ngắt dòng||&lt;form&gt;/biểu mẫu||&lt;video&gt;/chèn video]
Q: Trong HTML, thẻ {=x0} dùng để tạo
A: {=x1}
W: @x.1
T: Trong HTML, thẻ {=x0} dùng để tạo {=x1}.
E: {=x0}: {=x1}.
Q: Trong HTML, để tạo {=x1} ta dùng thẻ
A: {=x0}
W: @x.0

# 12|3|Bài 11.|NB|Thuộc tính CSS|mc
V: x=[color/màu chữ||background-color/màu nền||font-size/cỡ chữ||margin/lề ngoài||padding/khoảng đệm (lề trong)||border/đường viền||text-align/căn lề văn bản||font-family/phông chữ||width/chiều rộng phần tử]
Q: Thuộc tính CSS {=x0} dùng để định dạng
A: {=x1}
W: @x.1
T: Thuộc tính CSS {=x0} dùng để định dạng {=x1}.
E: {=x0}: {=x1}.

# 12|0|Bài 1.|TH|Trí tuệ nhân tạo
I: Xét các nhận định về trí tuệ nhân tạo (AI).
S!: Học máy (machine learning) giúp máy tính học từ dữ liệu mà không cần lập trình tường minh từng quy tắc.
S!: ChatGPT, Gemini, Claude là ví dụ về mô hình ngôn ngữ lớn.
S?: Trí tuệ nhân tạo luôn đưa ra kết quả chính xác tuyệt đối.
S!: Nhận dạng khuôn mặt để mở khoá điện thoại là một ứng dụng của AI.
S!: Dữ liệu huấn luyện thiên lệch có thể khiến hệ thống AI đưa ra quyết định thiếu công bằng.
S?: Sử dụng AI để tạo tin giả về người khác là hành vi được pháp luật cho phép.
S!: Khi dùng AI hỗ trợ học tập, học sinh cần kiểm chứng thông tin và trung thực trong học tập.
S?: AI không cần dữ liệu để học.

# 10|2|Bài 11.|TH|Đạo đức và an toàn trên môi trường số
I: Xét các nhận định về đạo đức, pháp luật và an toàn trên môi trường số.
S!: Chia sẻ phần mềm bẻ khoá (crack) là vi phạm bản quyền.
S!: Không nên chia sẻ mật khẩu tài khoản cho người khác.
S?: Đăng ảnh của bạn khác lên mạng mà không xin phép là hoàn toàn bình thường.
S!: Cần kiểm tra nguồn tin trước khi chia sẻ để tránh lan truyền tin giả.
S!: Tấn công, lừa đảo qua mạng có thể bị xử lí theo quy định của pháp luật.
S?: Thư điện tử yêu cầu cung cấp mã OTP để “nhận thưởng” là thư đáng tin cậy.
S!: Nên bật xác thực hai yếu tố để tăng cường bảo mật tài khoản.
S?: Mật khẩu “123456” là mật khẩu mạnh.

# 11|0|Bài 1.|TH|Hệ điều hành và phần mềm
I: Xét các nhận định về hệ điều hành và phần mềm.
S!: Hệ điều hành quản lí tài nguyên phần cứng và cung cấp giao diện cho người dùng.
S!: Windows, macOS, Linux, Android, iOS là các hệ điều hành.
S?: Microsoft Word là một hệ điều hành.
S!: Phần mềm nguồn mở cho phép người dùng xem và sửa đổi mã nguồn theo giấy phép.
S?: Mọi phần mềm miễn phí đều là phần mềm nguồn mở.
S!: Trình điều khiển thiết bị (driver) giúp hệ điều hành giao tiếp với phần cứng.
S!: Cập nhật hệ điều hành thường xuyên giúp vá các lỗ hổng bảo mật.

# 12|1|Bài 3.|TH|Thiết bị mạng|mc
V: x=[router (bộ định tuyến)/kết nối các mạng khác nhau và định tuyến gói tin||switch (bộ chuyển mạch)/kết nối các thiết bị trong mạng LAN||modem/chuyển đổi tín hiệu để kết nối Internet qua đường truyền của nhà cung cấp||access point (điểm truy cập)/phát sóng Wi-Fi cho thiết bị kết nối không dây||card mạng (NIC)/giúp máy tính kết nối vào mạng||firewall (tường lửa)/kiểm soát, lọc lưu lượng mạng để bảo vệ hệ thống]
Q: Chức năng chính của {=x0} là
A: {=x1}
W: @x.1
T: Chức năng chính của {=x0} là {=x1}.
E: {=x0}: {=x1}.

# 12|4|Bài 19.|TH|Nghề nghiệp trong lĩnh vực tin học|mc
V: x=[lập trình viên/viết, kiểm thử và bảo trì phần mềm||quản trị mạng/vận hành, bảo trì hệ thống mạng máy tính||chuyên viên an ninh mạng/bảo vệ hệ thống trước các cuộc tấn công||nhà khoa học dữ liệu/phân tích dữ liệu lớn để rút ra tri thức||kĩ sư trí tuệ nhân tạo/xây dựng, huấn luyện các mô hình AI||thiết kế đồ hoạ/tạo sản phẩm hình ảnh bằng phần mềm đồ hoạ]
Q: Công việc chính của {=x0} là
A: {=x1}
W: @x.1
T: Công việc chính của {=x0} là {=x1}.
E: {=x0}: {=x1}.

# 10|4|Bài 20.|TH|Python – câu lệnh rẽ nhánh
V: x=-20..100; a=[0,10,40,60,80]
F: code:x = {=x} ¶ if x >= 50: ¶     print("Dat") ¶ elif x >= 0: ¶     print("Chua dat") ¶ else: ¶     print("Loi")
Q: Đoạn chương trình trong hình in ra
A: {=x>=50?'Dat':x>=0?'Chua dat':'Loi'}
W: Dat || Chua dat || Loi || Không in gì
E: x = {=x} nên in “{=x>=50?'Dat':x>=0?'Chua dat':'Loi'}”.
V: p=1..9; q=1..9
F: code:a = {=p} ¶ b = {=q} ¶ if a % 2 == 0 and b % 2 == 0: ¶     print(a + b) ¶ else: ¶     print(a * b)
Q: Đoạn chương trình trong hình in ra
A: =p%2===0&&q%2===0?p+q:p*q
W: p%2===0&&q%2===0?p*q:p+q; p+q+1; p*q+1
E: {=p%2===0&&q%2===0?'Cả hai số chẵn nên in a + b':'Không phải cả hai số chẵn nên in a * b'} = {=p%2===0&&q%2===0?p+q:p*q}.

# 11|2|Bài 22.|TH|Độ phức tạp thời gian
I: Xét các nhận định về độ phức tạp thời gian của thuật toán.
S!: Thuật toán có độ phức tạp O(n) có thời gian chạy tăng tuyến tính theo kích thước dữ liệu.
S!: Tìm kiếm nhị phân có độ phức tạp O(log n).
S?: Sắp xếp nổi bọt có độ phức tạp O(log n).
S!: Hai vòng lặp lồng nhau, mỗi vòng n lần, có độ phức tạp O(n²).
S!: Với dữ liệu lớn, thuật toán O(n log n) thường nhanh hơn thuật toán O(n²).
S?: Độ phức tạp thời gian không phụ thuộc vào kích thước dữ liệu đầu vào.
S!: Phân tích độ phức tạp giúp lựa chọn thuật toán phù hợp.

# 10|3|Bài 14.|TH|Phần mềm ứng dụng|mc
V: x=[Microsoft Word/soạn thảo văn bản||Microsoft Excel/bảng tính||PowerPoint/trình chiếu||GeoGebra/vẽ hình, minh hoạ toán học||Scratch/lập trình kéo thả cho người mới học||Python IDLE/viết và chạy chương trình Python||Photoshop/xử lí ảnh||Zoom/họp và học trực tuyến||Google Drive/lưu trữ đám mây]
Q: Phần mềm {=x0} chủ yếu dùng để
A: {=x1}
W: @x.1
T: Phần mềm {=x0} chủ yếu dùng để {=x1}.
E: {=x0}: {=x1}.

# 10|2|Bài 30.|TH|Python – truy cập phần tử danh sách
V: p=1..20; q=1..20; s=1..20; u=1..20
?: p!=q && s!=u && p+s!=q+u && p+u!=q+s && q+s!=p+u
Q: Cho đoạn chương trình Python: <code>a = [{=p}, {=q}, {=s}, {=u}]</code>; <code>print(a[1] + a[-1])</code>. Kết quả in ra màn hình là
A: =q+u
W: p+u; p+s; q+s
E: Chỉ số bắt đầu từ 0: <code>a[1]</code> = {=q}, <code>a[-1]</code> = {=u} (phần tử cuối) → {=q+u}.
I: Cho danh sách Python <code>a = [{=p}, {=q}, {=s}, {=u}]</code>.
S: <code>len(a)</code> có giá trị là {#4}.
S: <code>a[0]</code> có giá trị là {#p}.
S: <code>sum(a)</code> có giá trị là {#p+q+s+u}.
S: <code>a[-1]</code> có giá trị là {#u}.

# 10|0|Bài 31.|TH|Hệ nhị phân – đổi số
V: n=5..255
Q: Số thập phân {=n} được biểu diễn trong hệ nhị phân là
A: {=n.toString(2)}
W: {=(n+1).toString(2)} || {=(n*2).toString(2)} || {=(n-1).toString(2)} || {=(n+2).toString(2)}
E: Chia liên tiếp {=n} cho 2 và lấy các số dư theo thứ tự ngược lại: $ {=n}_{10}={=n.toString(2)}_2$.
Q: Số nhị phân $ {=n.toString(2)}_2$ có giá trị trong hệ thập phân là
A: =n
W: n+1; n-1; 2*n
E: Cộng các luỹ thừa của 2 ứng với các chữ số 1: $ {=n.toString(2)}_2={=n}$.

# 10,11|0|Bài 32.|TH|Đơn vị đo dung lượng lưu trữ
V: g=[4,8,16,32,64,128]; ms=[2,3,4,5,6,8]; k=1..64
Q: Theo quy ước 1 GB = 1 024 MB, {=k} GB bằng bao nhiêu MB?
A: =k*1024||MB
W: k*1000; k*1024*1024; k*8*1024
E: $ {=k}\cdot1024={=k*1024}$ MB.
Q: Một thẻ nhớ còn trống {=g} GB (1 GB = 1 024 MB). Nếu mỗi ảnh có dung lượng {=ms} MB thì thẻ nhớ lưu được tối đa bao nhiêu ảnh?
A: =floor(g*1024/ms)
W: floor(g*1000/ms); g*ms; floor(g*1024/ms)+ms
E: $\left\lfloor\dfrac{ {=g}\cdot1024}{ {=ms}}\right\rfloor={=floor(g*1024/ms)}$ ảnh.
I: Một thẻ nhớ còn trống {=g} GB, mỗi ảnh có dung lượng {=ms} MB (1 GB = 1 024 MB).
S: Dung lượng trống của thẻ là {#g*1024} MB.
S: Thẻ nhớ lưu được tối đa {#floor(g*1024/ms)} ảnh.
S!: 1 byte bằng 8 bit.
S?: 1 KB bằng 1 000 MB.

# 11|2|Bài 30.|TH|Sắp xếp nổi bọt – số phép so sánh
V: n=5..60
Q: Thuật toán sắp xếp nổi bọt (bubble sort) dạng cơ bản, không có cơ chế dừng sớm, thực hiện trên dãy {=n} phần tử. Tổng số phép so sánh là
A: =n*(n-1)/2
W: n*n; n*(n+1)/2; n-1
E: Lần duyệt thứ $i$ so sánh $n-i$ cặp: $({=n}-1)+({=n}-2)+\dots+1=\dfrac{ {=n}\cdot{=n-1}}{2}={=n*(n-1)/2}$.
I: Sắp xếp nổi bọt dạng cơ bản (không dừng sớm) trên dãy {=n} phần tử.
S: Số lần duyệt (vòng lặp ngoài) là {#n-1}.
S: Tổng số phép so sánh là {#n*(n-1)/2}.
S!: Độ phức tạp thời gian của thuật toán sắp xếp nổi bọt là $O(n^2)$.
S?: Thuật toán sắp xếp nổi bọt chỉ áp dụng được cho dãy có số phần tử chẵn.

# 11|2|Bài 31.|VD|Tìm kiếm tuần tự và tìm kiếm nhị phân
V: n=10..4000:7
Q: Thực hiện tìm kiếm nhị phân trên một dãy đã sắp xếp gồm {=n} phần tử. Trong trường hợp xấu nhất, số lần so sánh với phần tử ở giữa nhiều nhất là
A: =floor(Math.log2(n))+1
W: n; ceil(n/2); floor(Math.log2(n))+3
E: Mỗi lần so sánh, phạm vi tìm kiếm giảm khoảng một nửa: tối đa $\lfloor\log_2{=n}\rfloor+1={=floor(Math.log2(n))+1}$ lần.
Q: Thực hiện tìm kiếm tuần tự trên một dãy gồm {=n} phần tử. Trong trường hợp xấu nhất, số lần so sánh là
A: =n
W: floor(Math.log2(n))+1; ceil(n/2); n+1
E: Trường hợp xấu nhất phải duyệt hết {=n} phần tử.
I: Tìm kiếm một giá trị trong dãy gồm {=n} phần tử đã được sắp xếp.
S: Tìm kiếm tuần tự cần tối đa {#n} lần so sánh.
S: Tìm kiếm nhị phân cần tối đa {#floor(Math.log2(n))+1} lần so sánh.
S!: Tìm kiếm nhị phân chỉ áp dụng được cho dãy đã được sắp xếp.
S?: Trên dãy đã sắp xếp có nhiều phần tử, tìm kiếm nhị phân luôn chậm hơn tìm kiếm tuần tự.

# 12|1|Bài 30.|VD|Thời gian tải tệp qua mạng
V: sz=[50,100,200,250,500,700,1000,1500,2000]; sp=[10,20,25,40,50,80,100,200]
Q: Một tệp có dung lượng {=sz} MB được tải xuống qua đường truyền có tốc độ ổn định {=sp} Mbps (megabit/giây). Thời gian tải tối thiểu là bao nhiêu giây (làm tròn hàng phần mười, coi 1 byte = 8 bit)?
A: =sz*8/sp|1|s
W: sz/sp; sz/(8*sp); sz*8/sp*2
E: $ {=sz}$ MB $={=sz*8}$ Mb; $t=\dfrac{ {=sz*8}}{ {=sp}}\approx{=sz*8/sp|1}$ s.
I: Tải tệp {=sz} MB qua đường truyền ổn định {=sp} Mbps (1 byte = 8 bit).
S: Dung lượng tệp tương ứng {#sz*8} megabit.
S: Thời gian tải tối thiểu khoảng {#sz*8/sp|1} giây.
S!: Đơn vị Mbps đo tốc độ truyền dữ liệu theo bit trên giây.
S?: 1 byte bằng 10 bit.

# 12|2|Bài 31.|VD|CSS – mô hình hộp (box model)
V: w=[200,240,300,320,400,480,600]; pd=[5,8,10,12,15,20]; bd=[1,2,3,4,5]; mg=[5,10,15,20]
Q: Một phần tử <code>div</code> có CSS: <code>width: {=w}px; padding: {=pd}px; border: {=bd}px solid; margin: {=mg}px; box-sizing: content-box;</code>. Chiều rộng hiển thị của phần tử (tính cả viền, không tính lề ngoài margin) là bao nhiêu px?
A: =w+2*pd+2*bd||px
W: w; w+pd+bd; w+2*pd+2*bd+2*mg
E: $ {=w}+2\cdot{=pd}+2\cdot{=bd}={=w+2*pd+2*bd}$ px.
I: Phần tử <code>div</code> có <code>width: {=w}px; padding: {=pd}px; border: {=bd}px solid; margin: {=mg}px; box-sizing: content-box</code>.
S: Tổng phần đệm (padding) hai bên theo chiều ngang là {#2*pd} px.
S: Chiều rộng hiển thị của phần tử (tính cả viền) là {#w+2*pd+2*bd} px.
S: Không gian phần tử chiếm theo chiều ngang (tính cả margin) là {#w+2*pd+2*bd+2*mg} px.
S!: Thuộc tính margin tạo khoảng cách ở bên ngoài viền của phần tử.

# 12|0|Bài 32.|TH|Đánh giá độ chính xác của mô hình học máy
V: n=[200,250,400,500,800,1000,1200,2000]; pc=[70,75,80,85,88,90,92,95]
?: (n*pc)%100==0
Q: Một mô hình học máy phân loại ảnh được kiểm thử trên {=n} ảnh và phân loại đúng {=n*pc/100} ảnh. Độ chính xác (accuracy) của mô hình là bao nhiêu %?
A: =pc||%
W: 100-pc; pc/2+50; n*pc/10000
E: Độ chính xác $=\dfrac{ {=n*pc/100}}{ {=n}}\cdot100\%={=pc}$%.
I: Mô hình học máy được kiểm thử trên {=n} ảnh, phân loại đúng {=n*pc/100} ảnh.
S: Số ảnh mô hình phân loại sai là {#n-n*pc/100}.
S: Độ chính xác của mô hình là {#pc}%.
S!: Cần đánh giá mô hình trên dữ liệu kiểm thử không trùng với dữ liệu huấn luyện.
S?: Mô hình đạt độ chính xác cao trên dữ liệu kiểm thử thì luôn cho kết quả đúng trong mọi tình huống thực tế.
`,
cn: String.raw`
# 12|0|Bài 3.|TH|Cường độ dòng điện và điện năng tiêu thụ của thiết bị
V: d=[bóng đèn LED/9/6||bóng đèn LED/15/5||quạt điện/45/8||quạt điện/60/6||máy giặt/450/1||nồi cơm điện/700/1.5||nồi cơm điện/1000/1||bàn là/1000/0.5||bàn là/1200/0.5||ấm siêu tốc/1500/0.5||ấm siêu tốc/1800/0.25||máy sấy tóc/1200/0.25||máy sấy tóc/2000/0.2||điều hoà nhiệt độ/900/8||điều hoà nhiệt độ/1200/6||ti vi/80/5||ti vi/120/4||máy tính để bàn/200/6||bình nóng lạnh/2500/1]; n=1..4
Q: Một {=d0} có ghi 220 V – {=d1} W hoạt động đúng định mức. Cường độ dòng điện chạy qua thiết bị là bao nhiêu ampe (làm tròn hàng phần trăm)?
A: =d1/220|2|A
W: 220/d1; d1*220/1000; d1/110
E: $I=\dfrac PU=\dfrac{ {=d1}}{220}\approx{=d1/220|2}$ A.
Q: Một gia đình dùng {=n} chiếc {=d0} loại 220 V – {=d1} W, mỗi chiếc hoạt động trung bình {=d2} giờ mỗi ngày. Điện năng tiêu thụ của các thiết bị này trong 30 ngày là bao nhiêu kWh (làm tròn hàng phần trăm)?
A: =n*d1*d2*30/1000|2|kWh
W: n*d1*d2*30/100; n*d1*d2/1000; d1*d2*30/1000*(n+1)
E: $A={=n}\cdot{=d1}\cdot{=d2}\cdot30$ Wh $\approx{=n*d1*d2*30/1000|2}$ kWh.
I: Gia đình dùng {=n} chiếc {=d0} loại 220 V – {=d1} W, mỗi chiếc hoạt động đúng định mức trung bình {=d2} giờ mỗi ngày.
S: Cường độ dòng điện qua mỗi thiết bị là {#d1/220|2} A.
S: Điện năng tiêu thụ của các thiết bị mỗi ngày là {#n*d1*d2/1000|3} kWh.
S: Điện năng tiêu thụ trong 30 ngày là {#n*d1*d2*30/1000|2} kWh.
S!: Aptomat bảo vệ mạch điện khi xảy ra quá tải hoặc ngắn mạch.

# 12|0|Bài 5.|VD|Mạch điện ba pha
V: Ip=[2,5,8,10,15,20,25]; Up=[220,230]
Q: Tải ba pha đối xứng nối hình tam giác có dòng điện pha {=Ip} A. Dòng điện dây là bao nhiêu ampe (làm tròn hàng phần mười)?
A: =sqrt(3)*Ip|1|A
W: Ip; Ip/sqrt(3); 3*Ip
E: Nối tam giác: $I_d=\sqrt3I_p\approx{=sqrt(3)*Ip|1}$ A.
Q: Nguồn ba pha nối hình sao có điện áp pha {=Up} V. Điện áp dây là bao nhiêu vôn (làm tròn hàng đơn vị)?
A: =sqrt(3)*Up|0|V
W: Up; Up/sqrt(3); 3*Up
E: Nối sao: $U_d=\sqrt3U_p\approx{=sqrt(3)*Up|0}$ V.
I: Xét mạch điện ba pha đối xứng.
S: Khi nối sao với $U_p={=Up}$ V thì điện áp dây khoảng {#sqrt(3)*Up|0} V.
S: Khi nối tam giác với $I_p={=Ip}$ A thì dòng điện dây khoảng {#sqrt(3)*Ip|1} A.
S!: Khi nối hình sao, dòng điện dây bằng dòng điện pha.
S?: Khi nối hình tam giác, điện áp dây bằng $\sqrt3$ lần điện áp pha.

# 12|1|Bài 11.|TH|Đọc trị số điện trở theo vòng màu
V: c1=[nâu/1||đỏ/2||cam/3||vàng/4||lục/5||lam/6||tím/7||xám/8||trắng/9]; c2=[đen/0||nâu/1||đỏ/2||cam/3||vàng/4||lục/5||lam/6||tím/7||xám/8||trắng/9]; c3=[đen/0||nâu/1||đỏ/2||cam/3||vàng/4]
Q: Một điện trở có các vòng màu theo thứ tự: {=c10} – {=c20} – {=c30} – nhũ vàng. Trị số điện trở là bao nhiêu ôm?
A: =(c11*10+c21)*10**c31||Ω
W: (c11*10+c21)*10**(c31+1); (c11*10+c21); (c21*10+c11)*10**c31
E: Hai vòng đầu: {=c11}{=c21}; vòng 3: × $10^{ {=c31}}$ → {=(c11*10+c21)*10**c31} Ω, sai số ±5%.
I: Điện trở có các vòng màu: {=c10} – {=c20} – {=c30} – nhũ vàng.
S: Trị số điện trở là {#(c11*10+c21)*10**c31} Ω.
S: Trị số điện trở tính theo kΩ là {#(c11*10+c21)*10**c31/1000} kΩ.
S!: Vòng nhũ vàng cho biết sai số ±5%.
S!: Vòng thứ ba cho biết hệ số nhân (số chữ số 0 thêm vào).

# 12|1|Bài 12.|VD|Điện trở hạn dòng cho LED
V: U=[3.3,5,9,12,24]; L=[1.8,2,2.2,3,3.2]; I=[5,10,15,20,25]
?: U>L+0.5
Q: Mắc một LED (điện áp làm việc {=L} V, dòng điện {=I} mA) vào nguồn {=U} V qua một điện trở hạn dòng. Trị số điện trở cần dùng là bao nhiêu ôm (làm tròn hàng đơn vị)?
A: =(U-L)/(I/1000)|0|Ω
W: U/(I/1000); (U-L)/I; (U+L)/(I/1000)
E: $R=\dfrac{U-U_{LED}}{I}=\dfrac{ {=r(U-L,2)}}{ {=I/1000}}\approx{=(U-L)/(I/1000)|0}$ Ω.
Q: LED (điện áp {=L} V, dòng {=I} mA) mắc nối tiếp điện trở vào nguồn {=U} V. Công suất toả nhiệt trên điện trở hạn dòng là bao nhiêu mW (làm tròn hàng đơn vị)?
A: =(U-L)*I|0|mW
W: U*I; L*I; (U-L)/I*1000
E: $P=(U-U_{LED})I={=r(U-L,2)}\cdot{=I}$ mW $\approx{=(U-L)*I|0}$ mW.

# 12|1|Bài 14.|TH|Transistor khuếch đại dòng
V: b=[50,80,100,150,200,250,300]; Ib=[5,10,20,25,40,50,100]
Q: Một transistor có hệ số khuếch đại dòng β = {=b}. Khi dòng base là {=Ib} μA thì dòng collector là bao nhiêu mA?
A: =b*Ib/1000||mA
W: b*Ib; b/Ib; b*Ib/100
E: $I_C=\beta I_B={=b}\cdot{=Ib}$ μA $={=b*Ib/1000}$ mA.
I: Transistor có β = {=b}, dòng base {=Ib} μA.
S: Dòng collector là {#b*Ib/1000} mA.
S: Dòng emitter là {#(b+1)*Ib/1000} mA.
S!: Transistor có thể dùng để khuếch đại hoặc làm khoá điện tử.
S?: Transistor chỉ có hai cực.

# 10|1|Bài 12.|TH|Tỉ lệ bản vẽ kĩ thuật
V: k=[2,5,10,20,50,100]; d=5..100:5; t=[thu nhỏ/1||phóng to/0]
Q: Một chi tiết được vẽ theo tỉ lệ {=t1?'1 : '+k:k+' : 1'}. Kích thước đo trên bản vẽ là {=d} mm thì kích thước thật là bao nhiêu mm?
A: =t1?d*k:d/k||mm
W: t1?d/k:d*k; d; d+k
E: Tỉ lệ {=t0}: kích thước thật = {=t1?'kích thước trên bản vẽ × '+k:'kích thước trên bản vẽ : '+k} = {=t1?d*k:d/k} mm.
I: Bản vẽ kĩ thuật được vẽ theo tỉ lệ {=t1?'1 : '+k:k+' : 1'}.
S: Kích thước {=d} mm trên bản vẽ ứng với kích thước thật {#t1?d*k:d/k} mm.
S!: Kích thước ghi trên bản vẽ là kích thước thật của vật thể, không phụ thuộc tỉ lệ.
S!: Tỉ lệ 1 : 1 là tỉ lệ nguyên hình.
S?: Tỉ lệ 2 : 1 là tỉ lệ thu nhỏ.

# 10|1|Bài 13.|TH|Hình chiếu vuông góc
I: Xét các nhận định về hình chiếu vuông góc (phương pháp góc chiếu thứ nhất).
S!: Hình chiếu đứng có hướng chiếu từ trước tới.
S!: Hình chiếu bằng có hướng chiếu từ trên xuống.
S!: Hình chiếu cạnh có hướng chiếu từ trái sang.
S?: Hình chiếu bằng đặt bên phải hình chiếu đứng.
S!: Hình chiếu bằng đặt dưới hình chiếu đứng.
S!: Nét liền đậm dùng để vẽ đường bao thấy.
S?: Nét đứt mảnh dùng để vẽ đường tâm, trục đối xứng.
S!: Nét gạch chấm mảnh dùng để vẽ đường tâm, trục đối xứng.

# 11|2|Bài 12.|VD|Dung tích xi lanh động cơ
V: D=40..100:2; S=40..100:2; i=[1,2,3,4,6]
Q: Một động cơ đốt trong có {=i} xi lanh, đường kính xi lanh {=D} mm, hành trình piston {=S} mm. Dung tích làm việc của động cơ là bao nhiêu cm³ (làm tròn hàng đơn vị)?
A: =PI*(D/10)**2/4*(S/10)*i|0|cm³
W: PI*(D/10)**2*(S/10)*i; PI*(D/10)**2/4*(S/10); (D/10)**2*(S/10)*i
E: $V_h=\dfrac{\pi D^2}{4}S\cdot i=\dfrac{\pi\cdot{=D/10}^2}{4}\cdot{=S/10}\cdot{=i}\approx{=PI*(D/10)**2/4*(S/10)*i|0}$ cm³.
V: Vs=100..600:10; e=[8,9,9.5,10,10.5,11,12,16,18,20]
Q: Xi lanh có thể tích công tác {=Vs} cm³ và tỉ số nén {=e}. Thể tích buồng cháy là bao nhiêu cm³ (làm tròn hàng phần mười)?
A: =Vs/(e-1)|1|cm³
W: Vs/e; Vs*(e-1); Vs/(e+1)
E: $\varepsilon=\dfrac{V_c+V_h}{V_c}\Rightarrow V_c=\dfrac{V_h}{\varepsilon-1}\approx{=Vs/(e-1)|1}$ cm³.
I: Động cơ có thể tích công tác một xi lanh {=Vs} cm³, tỉ số nén {=e}.
S: Thể tích buồng cháy là {#Vs/(e-1)|1} cm³.
S: Thể tích toàn phần của xi lanh là {#Vs+Vs/(e-1)|1} cm³.
S!: {=e>=14?'Tỉ số nén này phù hợp với động cơ diesel.':'Tỉ số nén này phù hợp với động cơ xăng.'}
S?: Động cơ 4 kì thực hiện một chu trình công tác sau 1 vòng quay trục khuỷu.

# 11|0|Bài 6.|TH|Tốc độ cắt khi gia công tiện
V: D=10..150:5; n=[200,300,400,500,630,800,1000,1250,1600]
Q: Khi tiện, phôi có đường kính {=D} mm quay với tốc độ {=n} vòng/phút. Tốc độ cắt là bao nhiêu m/phút (làm tròn hàng phần mười)?
A: =PI*D*n/1000|1|m/phút
W: PI*D*n; D*n/1000; PI*D*n/60000
E: $v=\dfrac{\pi Dn}{1000}=\dfrac{\pi\cdot{=D}\cdot{=n}}{1000}\approx{=PI*D*n/1000|1}$ m/phút.

# 11|1|Bài 9.|VD|Truyền động bánh răng và xích
V: n=[300,600,900,1200,1500,1800,3000]; Z1=10..40; Z2=20..80
?: Z2!==Z1
Q: Bộ truyền bánh răng có bánh dẫn {=Z1} răng quay {=n} vòng/phút, bánh bị dẫn {=Z2} răng. Tốc độ quay của bánh bị dẫn là bao nhiêu vòng/phút (làm tròn hàng đơn vị)?
A: =n*Z1/Z2|0|vòng/phút
W: n*Z2/Z1; n; n/Z2
E: $n_2=n_1\dfrac{Z_1}{Z_2}={=n}\cdot\dfrac{ {=Z1}}{ {=Z2}}\approx{=n*Z1/Z2|0}$ vòng/phút.
I: Bộ truyền bánh răng: bánh dẫn {=Z1} răng quay {=n} vòng/phút, bánh bị dẫn {=Z2} răng.
S: Tỉ số truyền $i=\dfrac{Z_2}{Z_1}$ bằng {#Z2/Z1|2}.
S: Tốc độ quay của bánh bị dẫn là {#n*Z1/Z2|0} vòng/phút.
S!: {=Z2>Z1?'Bộ truyền này làm giảm tốc độ quay.':'Bộ truyền này làm tăng tốc độ quay.'}
S!: Bánh răng có số răng nhiều hơn thì quay chậm hơn.

# 11|3|Bài 19.|TH|Chi phí nhiên liệu ô tô
V: c=4..12:0.5; d=20..800:10; g=[20,21,22,23,24,25,26]
Q: Một ô tô tiêu thụ {=c} lít xăng/100 km. Đi quãng đường {=d} km với giá xăng {=g} nghìn đồng/lít thì chi phí nhiên liệu là bao nhiêu nghìn đồng (làm tròn hàng đơn vị)?
A: =c*d/100*g|0|nghìn đồng
W: c*d*g/10; c*d/100; c/100*g
E: Lượng xăng: $ {=c}\cdot\dfrac{ {=d}}{100}={=c*d/100}$ lít; chi phí $\approx{=c*d/100*g|0}$ nghìn đồng.
I: Ô tô tiêu thụ {=c} lít/100 km, đi {=d} km, giá xăng {=g} nghìn đồng/lít.
S: Lượng xăng tiêu thụ là {#c*d/100} lít.
S: Chi phí nhiên liệu là {#c*d/100*g|0} nghìn đồng.
S!: Duy trì áp suất lốp đúng tiêu chuẩn giúp tiết kiệm nhiên liệu.
S?: Ô tô điện thải khí CO₂ trực tiếp khi vận hành như ô tô chạy xăng.

# 12|0|Bài 7.|TH|Điện mặt trời áp mái
V: P=[2,3,5,8,10,15,20]; h=3..5.5:0.5; g=[2000,2500,3000]
Q: Một hệ điện mặt trời áp mái công suất {=P} kWp, trung bình mỗi ngày phát điện tương đương {=h} giờ nắng đỉnh. Sản lượng điện mỗi tháng (30 ngày) khoảng bao nhiêu kWh?
A: =P*h*30||kWh
W: P*h; P*h*30*1000; P*30
E: $ {=P}\cdot{=h}\cdot30={=P*h*30}$ kWh.
I: Hệ điện mặt trời áp mái {=P} kWp, trung bình {=h} giờ nắng đỉnh/ngày; giá điện {=g} đồng/kWh.
S: Sản lượng điện mỗi ngày khoảng {#P*h} kWh.
S: Sản lượng điện mỗi tháng (30 ngày) khoảng {#P*h*30} kWh.
S: Tiền điện tiết kiệm mỗi tháng khoảng {#P*h*30*g/1000} nghìn đồng.
S!: Điện mặt trời là nguồn năng lượng tái tạo.

# 10|0|Bài 2.|TH|Công nghệ và đời sống
I: Xét các nhận định về công nghệ và đời sống.
S!: Công nghệ là ứng dụng kiến thức khoa học vào giải quyết các vấn đề thực tiễn.
S!: Công nghệ in 3D tạo vật thể từ mô hình số bằng cách đắp từng lớp vật liệu.
S?: Mọi công nghệ mới đều không gây tác động tiêu cực đến môi trường.
S!: Năng lượng mặt trời và năng lượng gió là các nguồn năng lượng tái tạo.
S!: Đánh giá công nghệ cần xem xét hiệu quả, độ tin cậy, kinh tế và tác động môi trường.
S?: Than đá là nguồn năng lượng tái tạo.
S!: Robot công nghiệp giúp tự động hoá dây chuyền sản xuất.
S!: Internet vạn vật (IoT) cho phép các thiết bị kết nối và trao đổi dữ liệu qua mạng.

# 12|0|Bài 9.|TH|An toàn điện
I: Xét các nhận định về an toàn điện.
S!: Cần ngắt cầu dao, aptomat trước khi sửa chữa thiết bị điện.
S!: Aptomat (CB) tự động ngắt mạch khi xảy ra quá tải hoặc ngắn mạch.
S?: Có thể dùng dây đồng thay cho dây chảy của cầu chì để tiết kiệm.
S!: Thiết bị chống dòng rò (RCD/ELCB) bảo vệ con người khi có dòng điện rò.
S?: Chạm tay ướt vào ổ cắm điện là an toàn nếu điện áp chỉ 220 V.
S!: Vỏ kim loại của thiết bị điện cần được nối đất.
S!: Khi có người bị điện giật cần nhanh chóng ngắt nguồn điện.
S?: Có thể dùng tay không kéo người bị điện giật ra khỏi nguồn điện.

# 11|2|Bài 13.|TH|Nguyên lí động cơ bốn kì|mc
V: x=[nạp/piston đi xuống, xupap nạp mở, hoà khí (hoặc không khí) được hút vào xi lanh||nén/piston đi lên, hai xupap đóng, môi chất bị nén||cháy – dãn nở (sinh công)/nhiên liệu cháy, khí cháy đẩy piston đi xuống||thải/piston đi lên, xupap thải mở, khí thải được đẩy ra ngoài]
Q: Ở động cơ bốn kì, đặc điểm của kì {=x0} là
A: {=x1}
W: @x.1
E: Kì {=x0}: {=x1}.

# 12|1|Bài 16.|TH|Linh kiện điện tử|mc
V: x=[điện trở/hạn chế, điều chỉnh dòng điện và phân chia điện áp||tụ điện/tích và phóng điện, ngăn dòng một chiều, cho dòng xoay chiều đi qua||cuộn cảm/dẫn dòng một chiều, cản trở dòng xoay chiều||diode/cho dòng điện đi qua theo một chiều (chỉnh lưu)||transistor/khuếch đại tín hiệu hoặc làm khoá điện tử||LED/phát ánh sáng khi có dòng điện thuận đi qua||IC (vi mạch)/tích hợp nhiều linh kiện thực hiện chức năng xác định]
Q: Công dụng chính của {=x0} là
A: {=x1}
W: @x.1
T: Công dụng chính của {=x0} là {=x1}.
E: {=x0}: {=x1}.

# 10|1|Bài 30.|TH|Tỉ lệ bản vẽ kĩ thuật
V: tl=[2/1:2||5/1:5||10/1:10||20/1:20||50/1:50||100/1:100]; d=[12,18,25,30,40,45,60,75]
Q: Trên bản vẽ kĩ thuật tỉ lệ {=tl1}, một đoạn thẳng của chi tiết đo được {=d} mm (đo trực tiếp trên giấy). Kích thước thật tương ứng của chi tiết là bao nhiêu mm?
A: =d*tl0||mm
W: d/tl0; d*tl0/10; d+tl0
E: Tỉ lệ {=tl1}: kích thước thật gấp {=tl0} lần kích thước đo trên bản vẽ: $ {=d}\cdot{=tl0}={=d*tl0}$ mm.
I: Trên bản vẽ kĩ thuật tỉ lệ {=tl1}, một đoạn thẳng của chi tiết đo trên giấy được {=d} mm.
S: Kích thước thật của đoạn thẳng đó là {#d*tl0} mm.
S!: Con số kích thước ghi trên bản vẽ là kích thước thật của vật, không phụ thuộc vào tỉ lệ bản vẽ.
S?: Tỉ lệ {=tl1} là tỉ lệ phóng to.
S: Nếu vẽ theo tỉ lệ 1:1 thì đoạn thẳng đó dài {#d*tl0} mm trên bản vẽ.

# 10|0|Bài 31.|VD|Tiết kiệm điện khi dùng đèn LED
V: n=2..10; h=3..8; pl=[7,9,12]; ps=[60,75,100]; g=[2000,2500,3000]
Q: Một gia đình thay {=n} bóng đèn sợi đốt {=ps} W bằng {=n} bóng đèn LED {=pl} W (độ sáng tương đương); mỗi bóng dùng {=h} giờ/ngày. Với giá điện {=g} đồng/kWh, số tiền tiết kiệm được trong 30 ngày là bao nhiêu nghìn đồng (làm tròn hàng phần mười)?
A: =n*(ps-pl)*h*30/1000*g/1000|1|nghìn đồng
W: n*ps*h*30/1000*g/1000; n*(ps-pl)*h/1000*g/1000; (ps-pl)*h*30/1000*g/1000
E: Điện năng tiết kiệm: $ {=n}\cdot({=ps}-{=pl})\cdot{=h}\cdot30={=n*(ps-pl)*h*30/1000|2}$ kWh; tiền tiết kiệm $\approx{=n*(ps-pl)*h*30/1000*g/1000|1}$ nghìn đồng.
I: Thay {=n} bóng đèn sợi đốt {=ps} W bằng {=n} bóng đèn LED {=pl} W, mỗi bóng dùng {=h} giờ/ngày, giá điện {=g} đồng/kWh.
S: Điện năng tiết kiệm mỗi ngày là {#n*(ps-pl)*h/1000|3} kWh.
S: Số tiền tiết kiệm trong 30 ngày khoảng {#n*(ps-pl)*h*30/1000*g/1000|1} nghìn đồng.
S!: Đèn LED có hiệu suất phát sáng cao hơn đèn sợi đốt.
S?: Đèn sợi đốt biến phần lớn điện năng tiêu thụ thành quang năng.

# 11|1|Bài 30.|VD|Dung tích làm việc của động cơ
V: nx=[2,3,4]; D=[50,52,54,56,58,60,64,70]; st=[49,52,55,57,60,62,64]
Q: Một động cơ xăng {=nx} xi lanh có đường kính xi lanh {=D} mm, hành trình piston {=st} mm. Dung tích làm việc của động cơ là bao nhiêu cm³ (làm tròn hàng đơn vị)?
A: =nx*PI*D*D/4*st/1000|0|cm³
W: PI*D*D/4*st/1000; nx*PI*D*D*st/1000; nx*PI*D*st/1000
E: Một xi lanh: $V_h=\dfrac{\pi D^2}{4}S=\dfrac{\pi\cdot{=D}^2}{4}\cdot{=st}$ mm³ $\approx{=PI*D*D/4*st/1000|1}$ cm³; cả động cơ $\approx{=nx*PI*D*D/4*st/1000|0}$ cm³.
I: Động cơ xăng {=nx} xi lanh, đường kính xi lanh {=D} mm, hành trình piston {=st} mm.
S: Dung tích làm việc của một xi lanh khoảng {#PI*D*D/4*st/1000|1} cm³.
S: Dung tích làm việc của cả động cơ khoảng {#nx*PI*D*D/4*st/1000|0} cm³.
S!: Hành trình piston là quãng đường piston đi được giữa hai điểm chết.
S?: Dung tích làm việc của động cơ không phụ thuộc vào số xi lanh.

# 11|1|Bài 31.|VD|Tỉ số nén của động cơ
V: vh=[110,125,150,200,250,300,400,500]; vc=[12,14,15,18,20,25,30,40,50]
?: (vh+vc)/vc>=6 && (vh+vc)/vc<=12
Q: Một xi lanh động cơ xăng có thể tích công tác {=vh} cm³ và thể tích buồng cháy {=vc} cm³. Tỉ số nén của động cơ là bao nhiêu (làm tròn hàng phần mười)?
A: =(vh+vc)/vc|1
W: vh/vc; (vh+2*vc)/vc; (vh+vc)/(2*vc)
E: $\varepsilon=\dfrac{V_{tp}}{V_{bc}}=\dfrac{ {=vh}+{=vc}}{ {=vc}}\approx{=(vh+vc)/vc|1}$.
I: Xi lanh có thể tích công tác {=vh} cm³, thể tích buồng cháy {=vc} cm³.
S!: Thể tích toàn phần bằng tổng thể tích công tác và thể tích buồng cháy.
S: Thể tích toàn phần của xi lanh là {#vh+vc} cm³.
S: Tỉ số nén khoảng {#(vh+vc)/vc|1}.
S?: Động cơ diesel thường có tỉ số nén nhỏ hơn động cơ xăng.

# 11|0|Bài 32.|TH|Dung sai kích thước
V: d=[20,25,30,40,50,60]; es=[0.02,0.03,0.05,0.08,0.1]; ei=[-0.05,-0.03,-0.02,-0.01,0.01]
?: es>ei
Q: Một trục có kích thước danh nghĩa {=d} mm, sai lệch trên {=es} mm, sai lệch dưới {=ei} mm. Dung sai kích thước của trục là bao nhiêu mm?
A: =es-ei|2|mm
W: es+ei; es; d+es
E: $IT=es-ei={=es}-({=ei})={=es-ei|2}$ mm.
Q: Một trục có kích thước danh nghĩa {=d} mm, sai lệch trên {=es} mm, sai lệch dưới {=ei} mm. Kích thước giới hạn lớn nhất của trục là bao nhiêu mm?
A: =d+es|2|mm
W: d+ei; d-es; d+es-ei
E: $d_{\max}=d+es={=d}+{=es}={=d+es|2}$ mm.
I: Trục có kích thước danh nghĩa {=d} mm, sai lệch trên {=es} mm, sai lệch dưới {=ei} mm.
S: Kích thước giới hạn lớn nhất là {#d+es|2} mm.
S: Kích thước giới hạn nhỏ nhất là {#d+ei|2} mm.
S: Dung sai của kích thước là {#es-ei|2} mm.
S!: Dung sai luôn là một số dương.

# 12|0|Bài 30.|VD|Máy biến áp trong mạng điện
V: sc=[1100,1500,2000,2200,3000,4400]; tc=[30,45,60,90,120,150,300,600]; ua=[220,380]
Q: Một máy biến áp lí tưởng có cuộn sơ cấp {=sc} vòng, cuộn thứ cấp {=tc} vòng, mắc vào điện áp xoay chiều {=ua} V. Điện áp hai đầu cuộn thứ cấp là bao nhiêu vôn (làm tròn hàng phần mười)?
A: =ua*tc/sc|1|V
W: ua*sc/tc; 2*ua*tc/sc; ua*tc/sc/2
E: $\dfrac{U_1}{U_2}=\dfrac{N_1}{N_2}\Rightarrow U_2={=ua}\cdot\dfrac{ {=tc}}{ {=sc}}\approx{=ua*tc/sc|1}$ V.
I: Máy biến áp lí tưởng: cuộn sơ cấp {=sc} vòng, cuộn thứ cấp {=tc} vòng, điện áp sơ cấp {=ua} V xoay chiều.
S!: Đây là máy hạ áp.
S: Điện áp hai đầu cuộn thứ cấp khoảng {#ua*tc/sc|1} V.
S!: Máy biến áp hoạt động dựa trên hiện tượng cảm ứng điện từ.
S?: Máy biến áp có thể biến đổi điện áp của dòng điện một chiều không đổi.

# 12|1|Bài 31.|VD|Chọn điện trở hạn dòng cho LED
V: u=[5,6,9,12,15,24]; ul=[1.8,2,2.2,3,3.2]; i=[10,15,20,25]
Q: Mắc nối tiếp một LED với một điện trở vào nguồn một chiều {=u} V. LED có điện áp làm việc {=ul} V và dòng điện định mức {=i} mA. Giá trị điện trở cần dùng là bao nhiêu ôm (làm tròn hàng đơn vị)?
A: =(u-ul)/(i/1000)|0|Ω
W: u/(i/1000); ul/(i/1000); (u-ul)/i
E: $R=\dfrac{U-U_{LED}}{I}=\dfrac{ {=u}-{=ul}}{ {=i/1000}}\approx{=(u-ul)/(i/1000)|0}$ Ω.
I: LED ({=ul} V; {=i} mA) mắc nối tiếp với điện trở vào nguồn {=u} V.
S: Điện áp đặt vào điện trở là {#u-ul|1} V.
S: Giá trị điện trở cần dùng khoảng {#(u-ul)/(i/1000)|0} Ω.
S!: LED chỉ phát sáng khi được phân cực thuận.
S?: Mắc LED trực tiếp vào nguồn có điện áp lớn hơn nhiều so với điện áp làm việc luôn an toàn cho LED.
`,
van: String.raw`
# 10,11,12|0|Bài 1.|NB|Tác giả – tác phẩm|mc
V: x=[Truyện Kiều/Nguyễn Du||Bình Ngô đại cáo/Nguyễn Trãi||Chí Phèo/Nam Cao||Vợ nhặt/Kim Lân||Tràng giang/Huy Cận||Vội vàng/Xuân Diệu||Tây Tiến/Quang Dũng||Việt Bắc/Tố Hữu||Sóng/Xuân Quỳnh||Người lái đò sông Đà/Nguyễn Tuân||Ai đã đặt tên cho dòng sông?/Hoàng Phủ Ngọc Tường||Chiếc thuyền ngoài xa/Nguyễn Minh Châu||Hai đứa trẻ/Thạch Lam||Tự tình (bài II)/Hồ Xuân Hương||Câu cá mùa thu (Thu điếu)/Nguyễn Khuyến||Tuyên ngôn Độc lập/Hồ Chí Minh||Rừng xà nu/Nguyễn Trung Thành||Những đứa con trong gia đình/Nguyễn Thi||Số đỏ/Vũ Trọng Phụng||Đây thôn Vĩ Dạ/Hàn Mặc Tử||Đất Nước (trích “Mặt đường khát vọng”)/Nguyễn Khoa Điềm||Rô-mê-ô và Giu-li-ét/Sếch-xpia||Ông già và biển cả/Hê-minh-uê||Những người khốn khổ/Vích-to Huy-gô||Thuốc/Lỗ Tấn||Chiến tranh và hoà bình/Lép Tôn-xtôi||Hoàng tử bé/Ăng-toan đơ Xanh-tơ Ê-xu-pe-ri]
Q: Tác phẩm “{=x0}” là của tác giả
A: {=x1}
W: @x.1
T: Tác phẩm “{=x0}” là của {=x1}.
E: “{=x0}” – {=x1}.
Q: Tác phẩm nào sau đây là của {=x1}?
A: {=x0}
W: @x.0

# 10,11,12|0|Bài 2.|NB|Thể loại tác phẩm|mc
V: x=[Truyện Kiều/truyện thơ Nôm||Bình Ngô đại cáo/cáo||Chí Phèo/truyện ngắn||Số đỏ/tiểu thuyết||Hịch tướng sĩ/hịch||Người lái đò sông Đà/tuỳ bút||Ai đã đặt tên cho dòng sông?/bút kí||Rô-mê-ô và Giu-li-ét/bi kịch||Tuyên ngôn Độc lập/văn chính luận||Đăm Săn/sử thi||Thánh Gióng/truyền thuyết||Tấm Cám/truyện cổ tích||Hai đứa trẻ/truyện ngắn||Chiến tranh và hoà bình/tiểu thuyết]
Q: Tác phẩm “{=x0}” thuộc thể loại
A: {=x1}
W: @x.1
T: Tác phẩm “{=x0}” thuộc thể loại {=x1}.
E: “{=x0}”: {=x1}.

# 10,11,12|0|Bài 3.|TH|Thể thơ|mc
V: x=[Truyện Kiều/lục bát||Việt Bắc/lục bát||Chinh phụ ngâm (bản diễn Nôm)/song thất lục bát||Qua Đèo Ngang/thất ngôn bát cú Đường luật||Câu cá mùa thu (Thu điếu)/thất ngôn bát cú Đường luật||Tự tình (bài II)/thất ngôn bát cú Đường luật||Sóng/thơ năm chữ||Đất Nước (Nguyễn Khoa Điềm)/thơ tự do||Tràng giang/thơ bảy chữ||Tây Tiến/thơ bảy chữ||Bánh trôi nước/thất ngôn tứ tuyệt Đường luật]
Q: Bài thơ/tác phẩm “{=x0}” được viết theo thể
A: {=x1}
W: lục bát || song thất lục bát || thất ngôn bát cú Đường luật || thất ngôn tứ tuyệt Đường luật || thơ năm chữ || thơ bảy chữ || thơ tự do
T: “{=x0}” được viết theo thể {=x1}.
E: “{=x0}”: {=x1}.

# 10,11,12|0|Bài 4.|VD|Tư duy phản biện – lỗi lập luận|mc
V: x=[“Bạn ấy học giỏi nên chắc chắn bạn ấy cũng hát hay.”/suy luận thiếu căn cứ, khái quát vội vàng||“Ai cũng dùng điện thoại này, vậy nó chắc chắn là tốt nhất.”/dựa vào số đông thay cho lí lẽ||“Hoặc em đạt điểm 10, hoặc em là người thất bại.”/ngụy biện hai lựa chọn (trắng – đen)||“Ý kiến của bạn sai vì bạn còn nhỏ tuổi.”/công kích cá nhân thay vì phản bác lập luận||“Từ khi có mạng xã hội, trời mưa nhiều hơn; vậy mạng xã hội gây ra mưa.”/nhầm lẫn tương quan với nhân quả||“Nếu cho học sinh dùng điện thoại 5 phút, rồi các em sẽ bỏ học.”/ngụy biện dốc trượt (suy diễn quá đà)||“Thầy giáo nổi tiếng nói vậy nên điều đó chắc chắn đúng.”/viện dẫn uy tín không phù hợp]
Q: Lập luận {=x0} mắc lỗi nào sau đây?
A: {=x1}
W: @x.1
T: Lập luận {=x0} mắc lỗi {=x1}.
E: {=x0} – {=x1}.

# 10,11,12|0|Bài 5.|TH|Phương thức biểu đạt|mc
V: x=[“Hà Nội có 36 phố phường, mỗi phố gắn với một nghề thủ công truyền thống.”/thuyết minh||“Sáng nay, Lan dậy sớm, đạp xe đến trường và gặp lại người bạn cũ.”/tự sự||“Bầu trời xanh ngắt, những đám mây trắng lững lờ trôi trên đỉnh núi.”/miêu tả||“Đọc sách giúp con người mở mang tri thức, vì vậy mỗi học sinh cần hình thành thói quen đọc.”/nghị luận||“Ôi, quê hương tôi đẹp biết bao, mỗi lần đi xa lòng lại nao nao thương nhớ!”/biểu cảm||“Kính gửi Ban Giám hiệu, em xin phép nghỉ học một buổi vì lí do sức khoẻ.”/hành chính – công vụ||“Vịnh Hạ Long được UNESCO công nhận là Di sản thiên nhiên thế giới năm 1994.”/thuyết minh||“Chúng ta cần hành động ngay để giảm rác thải nhựa, bởi đại dương đang bị đe doạ.”/nghị luận]
Q: Phương thức biểu đạt chính của câu văn {=x0} là
A: {=x1}
W: tự sự || miêu tả || biểu cảm || nghị luận || thuyết minh || hành chính – công vụ
T: Phương thức biểu đạt chính của câu văn {=x0} là {=x1}.
E: {=x0}: {=x1}.

# 10,11,12|1|Bài 6.|TH|Thao tác lập luận|mc
V: x=[“Tự học là quá trình người học tự giác, chủ động tìm tòi, lĩnh hội tri thức.”/giải thích||“Chẳng hạn, nhà bác học Ê-đi-xơn đã thất bại hàng nghìn lần trước khi thành công.”/chứng minh||“Lối sống ảo khiến nhiều bạn trẻ xa rời thực tế, giảm kĩ năng giao tiếp và sức khoẻ.”/phân tích||“Tuy nhiên, không phải mọi thông tin trên mạng đều đúng; cần biết chọn lọc.”/bác bỏ||“Nếu thơ Xuân Diệu sôi nổi, vồ vập thì thơ Huy Cận lại trầm lắng, suy tư.”/so sánh||“Lòng biết ơn là phẩm chất đáng quý; thiếu nó, con người dễ trở nên ích kỉ.”/bình luận]
Q: Câu văn {=x0} sử dụng chủ yếu thao tác lập luận
A: {=x1}
W: @x.1
T: Câu văn {=x0} sử dụng thao tác lập luận {=x1}.
E: {=x0}: {=x1}.

# 10,11,12|0|Bài 7.|TH|Biện pháp tu từ trong câu văn|mc
V: x=[“Mặt hồ phẳng lặng như một tấm gương khổng lồ.”/so sánh||“Ông mặt trời thức dậy, vươn vai chào ngày mới.”/nhân hoá||“Cả sân vận động reo hò khi đội tuyển ghi bàn.”/hoán dụ||“Thuyền về có nhớ bến chăng, bến thì một dạ khăng khăng đợi thuyền.” (ca dao)/ẩn dụ||“Học, học nữa, học mãi để không ngừng tiến bộ.”/điệp ngữ||“Tiếng cười của các em vang xa đến tận chân trời.”/nói quá||“Bà đã đi xa, để lại cho con cháu bao kỉ niệm.”/nói giảm, nói tránh||“Trong vườn có cam, có quýt, có bưởi, có xoài thơm ngát.”/liệt kê||“Cả lớp cười vỡ bụng khi nghe câu chuyện.”/nói quá||“Những chú chim sẻ ríu rít trò chuyện trên cành cây.”/nhân hoá]
Q: Biện pháp tu từ nổi bật trong câu {=x0} là
A: {=x1}
W: so sánh || nhân hoá || hoán dụ || ẩn dụ || điệp ngữ || nói quá || nói giảm, nói tránh || liệt kê
T: Câu {=x0} sử dụng biện pháp {=x1}.
E: {=x0}: {=x1}.

# 11,12|0|Bài 8.|TH|Văn học Việt Nam – kiến thức văn học sử
I: Xét các nhận định về văn học Việt Nam.
S!: Truyện Kiều được viết bằng chữ Nôm theo thể thơ lục bát.
S!: Bình Ngô đại cáo được xem là áng “thiên cổ hùng văn”, bản tuyên ngôn độc lập của dân tộc.
S?: Chí Phèo là một bài thơ của Nam Cao.
S!: Phong trào Thơ mới (1932 – 1945) gắn với các tên tuổi như Xuân Diệu, Huy Cận, Hàn Mặc Tử.
S?: Tây Tiến được sáng tác trong thời kì kháng chiến chống Mỹ.
S!: Tây Tiến được Quang Dũng sáng tác năm 1948, trong kháng chiến chống thực dân Pháp.
S!: Tuyên ngôn Độc lập được Chủ tịch Hồ Chí Minh đọc ngày 2-9-1945.
S?: Truyện Kiều là tác phẩm của Nguyễn Trãi.
S!: Thơ thất ngôn bát cú Đường luật gồm 8 câu, mỗi câu 7 chữ.
S?: Thể thơ lục bát gồm các cặp câu 5 chữ và 7 chữ.

# 10|0|Bài 9.|TH|Tiếng Việt – từ ngữ và ngữ pháp
I: Xét các nhận định về tiếng Việt.
S!: Từ “xe đạp” là từ ghép chính phụ.
S!: Từ “lấp lánh” là từ láy.
S?: Từ “quần áo” là từ láy.
S!: Câu “Trời mưa nên đường trơn.” là câu ghép.
S!: Câu tục ngữ “Ăn quả nhớ kẻ trồng cây” khuyên con người biết ơn.
S?: “Nhanh như chớp” là một câu tục ngữ hoàn chỉnh.
S!: Dấu ngoặc kép có thể dùng để đánh dấu lời dẫn trực tiếp.
S?: Từ Hán Việt “phụ nữ” và từ thuần Việt “đàn bà” luôn có sắc thái biểu cảm giống hệt nhau.

# 10,11,12|1|Bài 9.|TH|Phép liên kết câu|mc
V: x=[“Lan rất chăm học. Bạn ấy luôn đứng đầu lớp.”/phép thế||“Mùa xuân về. Mùa xuân mang theo sức sống mới.”/phép lặp||“Trời đã khuya. Tuy vậy, mẹ vẫn ngồi khâu áo.”/phép nối||“Cánh đồng đã vào mùa gặt. Những bông lúa trĩu hạt nghiêng mình trong gió.”/phép liên tưởng||“Trời đổ mưa to. Vì vậy, trận đấu phải hoãn lại.”/phép nối]
Q: Hai câu văn {=x0} liên kết với nhau chủ yếu bằng
A: {=x1}
W: phép lặp || phép thế || phép nối || phép liên tưởng || phép trái nghĩa
E: {=x0}: {=x1}.

# 10,11,12|0|Bài 20.|NB|Nghĩa của yếu tố Hán Việt|mc
V: x=[hải/hải cảng/biển||sơn/sơn hà/núi||giang/giang sơn/sông||thiên/thiên nhiên/trời||địa/địa cầu/đất||nhân/nhân loại/người||thủy/thủy triều/nước||hỏa/hỏa hoạn/lửa||nguyệt/nguyệt thực/mặt trăng||nhật/nhật thực/mặt trời||mộc/thảo mộc/cây||thảo/thảo nguyên/cỏ||thạch/thạch nhũ/đá||ngư/ngư dân/cá||điểu/đà điểu/chim||mã/mã lực/ngựa||phụ/phụ huynh/cha||mẫu/mẫu tử/mẹ||tâm/tâm sự/lòng||khẩu/khẩu ngữ/miệng||mục/mục kích/mắt||đại/đại dương/lớn||bạch/bạch cầu/trắng||huynh/huynh đệ/anh||quốc/quốc kì/đất nước||gia/gia đình/nhà||cư/cư dân/ở||hành/bộ hành/đi||vô/vô tận/không||đa/đa dạng/nhiều||thiểu/thiểu số/ít||cổ/cổ kính/xưa, cũ||tân/tân binh/mới||ái/ái quốc/yêu]
Q: Yếu tố “{=x0}” trong từ “{=x1}” có nghĩa là
A: {=x2}
W: @x.2
T: Yếu tố “{=x0}” trong từ “{=x1}” có nghĩa là “{=x2}”.
E: “{=x0}” trong “{=x1}” nghĩa là “{=x2}”.

# 10,11,12|0|Bài 21.|TH|Thành ngữ, tục ngữ – hiểu nghĩa|mc
V: x=[Ăn cháo đá bát/vô ơn, phụ lại người đã giúp đỡ mình||Nước đổ đầu vịt/khuyên bảo, dạy dỗ mà người nghe không tiếp thu||Đẽo cày giữa đường/không có chính kiến, ai bảo gì cũng nghe theo||Ếch ngồi đáy giếng/hiểu biết hạn hẹp nhưng lại tự cao||Mò kim đáy bể/việc tìm kiếm vô cùng khó khăn||Đàn gảy tai trâu/nói điều hay với người không hiểu, không biết thưởng thức||Chân cứng đá mềm/ý chí vững vàng thì vượt qua mọi khó khăn||Một nắng hai sương/làm lụng vất vả, cực nhọc||Uống nước nhớ nguồn/biết ơn những người đã tạo dựng thành quả cho mình hưởng||Lá lành đùm lá rách/đùm bọc, giúp đỡ nhau lúc khó khăn||Có công mài sắt, có ngày nên kim/kiên trì, nhẫn nại thì sẽ thành công||Gần mực thì đen, gần đèn thì rạng/môi trường sống và bạn bè ảnh hưởng đến nhân cách con người||Thắt lưng buộc bụng/tiết kiệm, chi tiêu dè sẻn||Cưỡi ngựa xem hoa/làm việc qua loa, hời hợt, không đi vào chiều sâu||Ba chìm bảy nổi/cuộc đời long đong, vất vả, nhiều gian truân||Tre già măng mọc/thế hệ sau tiếp nối, thay thế thế hệ trước||Học thầy không tày học bạn/học hỏi từ bạn bè cũng rất quan trọng||Tốt gỗ hơn tốt nước sơn/phẩm chất bên trong quan trọng hơn vẻ bề ngoài||Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao/đoàn kết tạo nên sức mạnh||Ăn quả nhớ kẻ trồng cây/nhớ ơn người đã làm ra thành quả mình được hưởng||Bán anh em xa, mua láng giềng gần/hàng xóm gần gũi có thể giúp nhau kịp thời khi cần]
Q: Thành ngữ, tục ngữ “{=x0}” có nghĩa là
A: {=x1}
W: @x.1
T: “{=x0}” có nghĩa là {=x1}.
E: “{=x0}”: {=x1}.
Q: Thành ngữ, tục ngữ nào sau đây có nghĩa “{=x1}”?
A: {=x0}
W: @x.0

# 10,11,12|0|Bài 22.|NB|Kiểu câu chia theo mục đích nói|mc
V: x=[Hôm nay lớp em được nghỉ học vì trường tổ chức hội thao./câu trần thuật||Em đã hoàn thành bài tập về nhà chưa?/câu nghi vấn||Các em hãy giữ trật tự trong giờ học!/câu cầu khiến||Ôi, cánh đồng lúa chín vàng đẹp quá!/câu cảm thán||Đừng xả rác bừa bãi nơi công cộng!/câu cầu khiến||Chao ôi, bầu trời đêm nay nhiều sao quá!/câu cảm thán||Mùa xuân, cây cối đâm chồi nảy lộc./câu trần thuật||Ai là tác giả của bài thơ “Tây Tiến”?/câu nghi vấn||Bao giờ lớp mình đi tham quan bảo tàng?/câu nghi vấn||Hãy tắt điện trước khi ra khỏi phòng./câu cầu khiến||Thương thay cho những mảnh đời bất hạnh!/câu cảm thán||Hà Nội là thủ đô của nước Cộng hoà xã hội chủ nghĩa Việt Nam./câu trần thuật||Vì sao lá cây có màu xanh?/câu nghi vấn||Mẹ em là giáo viên dạy Toán./câu trần thuật||Chúng ta cùng nhau dọn vệ sinh lớp học nào!/câu cầu khiến||Đẹp biết bao những làng quê Việt Nam mùa lúa chín!/câu cảm thán]
Q: Câu “{=x0}” thuộc kiểu câu nào (chia theo mục đích nói)?
A: {=x1}
W: @x.1
T: Câu “{=x0}” là {=x1}.
E: {=x0} → {=x1}.

# 10,11,12|0|Bài 23.|NB|Nhân vật và tác phẩm|mc
V: x=[Vợ nhặt/Tràng||Hai đứa trẻ/Liên||Rừng xà nu/Tnú||Những đứa con trong gia đình/Việt||Chiếc thuyền ngoài xa/Phùng||Truyện Kiều/Thuý Kiều||Số đỏ/Xuân Tóc Đỏ||Tắt đèn/chị Dậu||Vợ chồng A Phủ/Mị||Chữ người tử tù/Huấn Cao||Bến quê/Nhĩ||Thuốc (Lỗ Tấn)/Hoa Thuyên||Rô-mê-ô và Giu-li-ét/Rô-mê-ô||Ông già và biển cả/Xan-ti-a-gô||Những người khốn khổ/Giăng Van-giăng||Đôn Ki-hô-tê/Xan-chô Pan-xa||Tấm Cám/cô Tấm||Thánh Gióng/Gióng]
Q: Nhân vật “{=x1}” xuất hiện trong tác phẩm nào sau đây?
A: {=x0}
W: @x.0
T: Nhân vật “{=x1}” là nhân vật trong tác phẩm “{=x0}”.
E: {=x1} – nhân vật trong “{=x0}”.
Q: Nhân vật nào sau đây xuất hiện trong tác phẩm “{=x0}”?
A: {=x1}
W: @x.1

# 10,11,12|0|Bài 24.|NB|Từ trái nghĩa|mc
V: x=[siêng năng/lười biếng||dũng cảm/hèn nhát||trung thực/gian dối||khiêm tốn/kiêu ngạo||đoàn kết/chia rẽ||giàu có/nghèo khó||nhanh nhẹn/chậm chạp||sạch sẽ/bẩn thỉu||vui vẻ/buồn bã||cẩn thận/cẩu thả||hoà bình/chiến tranh||thành công/thất bại||tiết kiệm/lãng phí||ồn ào/yên tĩnh||đông đúc/vắng vẻ||mạnh mẽ/yếu ớt||sáng sủa/tối tăm||hiền lành/độc ác||xa lạ/thân quen||mở đầu/kết thúc||nhập khẩu/xuất khẩu]
Q: Từ trái nghĩa với từ “{=x0}” là
A: {=x1}
W: @x.1
T: Từ “{=x0}” trái nghĩa với từ “{=x1}”.
E: {=x0} ↔ {=x1}.
Q: Từ nào sau đây trái nghĩa với từ “{=x1}”?
A: {=x0}
W: @x.0
`,
anh: String.raw`
# 10,11,12|1|Unit 1.|TH|Synonyms – closest meaning|mc
V: x=[huge/enormous||reluctant/unwilling||reduce/decrease||encourage/motivate||remarkable/outstanding||remote/isolated||conceal/hide||assist/help||rapid/fast||ancient/very old||precise/accurate||vital/essential||attempt/try||obtain/get||modify/change||generous/giving freely||frightened/scared||brief/short]
Q: Choose the word CLOSEST in meaning to “{=x0.toUpperCase()}”.
A: {=x1}
W: @x.1
T: The word “{=x0}” is closest in meaning to “{=x1}”.
E: {=x0} ≈ {=x1}.
Q: Which word is CLOSEST in meaning to “{=x1}”?
A: {=x0}
W: @x.0

# 10,11,12|1|Unit 2.|TH|Antonyms – opposite meaning|mc
V: x=[ancient/modern||expand/shrink||generous/mean||permanent/temporary||optimistic/pessimistic||abundant/scarce||accept/reject||include/exclude||private/public||rural/urban||maximum/minimum||strengthen/weaken||polite/rude||cheap/expensive||visible/invisible||success/failure||arrive/depart]
Q: Choose the word OPPOSITE in meaning to the word in capitals: “{=x0.toUpperCase()}”
A: {=x1}
W: @x.1
T: “{=x0}” is opposite in meaning to “{=x1}”.
E: {=x0} ↔ {=x1}.
Q: Which word is OPPOSITE in meaning to “{=x1}”?
A: {=x0}
W: @x.0

# 10,11,12|1|Unit 3.|TH|Vocabulary – environment and society|mc
V: x=[deforestation/the cutting down of trees in a large area||pollution/the presence of harmful substances in air, water or soil||recycle/to process used materials so that they can be used again||renewable energy/energy from sources that are naturally replaced, such as wind and sunlight||biodiversity/the variety of plants and animals in a particular place||urbanisation/the process of more people moving to live in cities||volunteer/a person who does work without being paid||heritage/traditions, buildings and objects passed down from the past||endangered species/animals or plants at risk of disappearing||carbon footprint/the amount of carbon dioxide produced by a person's activities||sustainable/able to continue without harming the environment||ecotourism/tourism to natural areas that protects the environment]
Q: Which word or phrase matches the definition: “{=x1}”?
A: {=x0}
W: @x.0
T: “{=x0}” means {=x1}.
E: {=x0}: {=x1}.
Q: What does “{=x0}” mean?
A: {=x1}
W: @x.1

# 10,11,12|1|Unit 4.|TH|Vocabulary – technology and education|mc
V: x=[artificial intelligence/the ability of computers to perform tasks that normally need human intelligence||blended learning/a combination of online learning and face-to-face classes||password/a secret word used to access an account||device/a piece of equipment made for a particular purpose||download/to copy data from the Internet to your computer or phone||cyberbullying/using the Internet to hurt or threaten someone||scholarship/money given to a student to help pay for education||curriculum/the subjects included in a course of study||lifelong learning/continuing to learn throughout your life||e-book/a book in electronic form||application/a program designed to do a particular job on a phone or computer]
Q: Which word or phrase matches the definition: “{=x1}”?
A: {=x0}
W: @x.0
T: “{=x0}” means {=x1}.
E: {=x0}: {=x1}.

# 10,11,12|2|Unit 5.|TH|Prepositions|mc
V: x=[She is interested ______ learning Korean./in||Students should take part ______ community activities./in||The city is famous ______ its ancient temples./for||He apologised ______ being late for class./for||We are looking forward ______ visiting Singapore next summer./to||Young people should be aware ______ the dangers of fake news./of||The success of the project depends ______ teamwork./on||She has been good ______ maths since primary school./at||Many species are ______ the verge of extinction./on||He succeeded ______ passing the driving test./in||My brother is afraid ______ spiders./of||The museum is full ______ ancient artefacts./of]
Q: Choose the correct preposition: {=x0}
A: {=x1}
W: in || on || at || for || of || to || with || about || from
E: {=x0.replace('______','<b>'+x1+'</b>')}

# 10,11,12|2|Unit 6.|TH|Collocations with make / do / take / have|mc
V: x=[I need to ______ my homework before dinner./do||She wants to ______ a difference in her community./make||Could you ______ me a favour?/do||Let's ______ a photo in front of the Eiffel Tower./take||We should ______ an effort to save water./make||The scientist ______ an important discovery./made||Please ______ notes during the lecture./take||They ______ a great time at the festival./had||You should ______ some exercise every day./do||It's important to ______ responsibility for your actions./take||Don't ______ a noise in the library./make||We ______ a party to celebrate her birthday./had]
Q: Choose the correct word: {=x0}
A: {=x1}
W: make || do || take || have || made || did || took || had
E: {=x0.replace('______','<b>'+x1+'</b>')}

# 10,11,12|2|Unit 7.|TH|Verb tenses in context|mc
V: x=[By the time we arrived, the film ______./had started/started/has started/was starting||She ______ English for five years so far./has studied/studies/studied/is studying||Look! The children ______ in the garden./are playing/play/played/have played||If I were you, I ______ that job offer./would accept/will accept/accept/accepted||If it rains tomorrow, we ______ the picnic./will cancel/would cancel/cancelled/had cancelled||This time next week, they ______ on a beach in Phu Quoc./will be lying/will lie/are lying/lie||When I called her, she ______ dinner./was cooking/cooked/is cooking/has cooked||The Olympic Games ______ every four years./are held/hold/are holding/have held||I wish I ______ more free time to travel./had/have/will have/am having||He suggested ______ to the museum on Sunday./going/to go/go/went||Mai is used to ______ up early./getting/get/got/gets||The letter ______ yesterday./was sent/sent/is sent/has been sent||It's time we ______ action to protect the ocean./took/take/will take/taking||Not only ______ well, but she also dances beautifully./does she sing/she sings/she does sing/sings she||I ______ my keys. I can't find them anywhere./have lost/lost/had lost/was losing||The bridge ______ by the end of next year./will have been completed/will complete/is completed/completes]
Q: Choose the best answer: {=x0}
A: {=x1}
W: {=x2} || {=x3} || {=x4}
E: {=x0.replace('______','<b>'+x1+'</b>')}

# 10,11,12|2|Unit 8.|TH|Relative clauses|mc
V: x=[The man ______ lives next door is a doctor./who||This is the house ______ I was born./where||The girl ______ bike was stolen called the police./whose||Do you remember the day ______ we first met?/when||Hoi An, ______ is a UNESCO World Heritage Site, attracts many tourists./which||The teacher to ______ I spoke yesterday is very kind./whom||The reason ______ he left early is still unknown./why||The book ______ I borrowed from the library is interesting./which]
Q: Choose the correct relative pronoun or adverb: {=x0}
A: {=x1}
W: who || whom || whose || which || where || when || why
E: {=x0.replace('______','<b>'+x1+'</b>')}

# 10,11,12|3|Unit 9.|TH|Everyday communication|mc
V: x=[Lan: “Thank you so much for helping me with the project.” – Mai: “______”/You're welcome./I'm sorry about that./Yes, please./Of course not.||A: “Would you mind opening the window?” – B: “______”/Not at all. I'll do it now./Yes, I would. Go ahead./No, I don't think so./I'm afraid I'm not.||A: “Congratulations on winning the scholarship!” – B: “______”/Thank you. I'm really happy./Never mind./That's all right./You're welcome.||A: “How about joining our tree-planting campaign this weekend?” – B: “______”/That sounds great!/I'm fine, thanks./Yes, I do./It doesn't matter.||A: “Can I borrow your dictionary?” – B: “______”/Sure, here you are./Yes, you can't./No, thank you./I'd love to.||A: “Sorry, I'm late.” – B: “______”/Never mind. Come in, please./You're welcome./Thank you./Congratulations!||A: “Shall we go to the museum this afternoon?” – B: “______”/Good idea!/No, we shan't./I'm afraid so./Yes, we did.||A: “I think we should ban plastic bags.” – B: “______ They harm the environment.”/I couldn't agree more./That's not true at all./Never mind./You're welcome.]
Q: Choose the best response: {=x0}
A: {=x1}
W: {=x2} || {=x3} || {=x4}
E: Best response: “{=x1}”.

# 10,11,12|4|Unit 10.|VD|Reading a chart – international visitors|mc
V: a=3..8:0.1; b=6..13:0.1; c=9..18:0.1; cn=[Country A||Country B||Country C||Country D||Country E||Country F]
F: @bieudo data={=a}|{=b}|{=c}; nhan=2022|2023|2024; donvi=million
Q: The chart shows the number of international visitors to {=cn} from 2022 to 2024 (hypothetical data). By about what percentage did the number of visitors increase from 2023 to 2024?
A: =(c-b)/b*100|0|%
W: (c-b)/c*100; c-b; c/b*10
E: $\dfrac{ {=c}-{=b}}{ {=b}}\cdot100\%\approx{=(c-b)/b*100|0}$%.
Q: According to the chart (hypothetical data), how many international visitors in total came to {=cn} from 2022 to 2024?
A: =a+b+c|1| million
W: (a+b+c)/3; c-a; a+b
E: {=a} + {=b} + {=c} = {=a+b+c} million.

# 10,11,12|5|Unit 10.|TH|Sentence transformation|mc
V: x=[“I am studying for the exam,” she said./She said that she was studying for the exam./She said that I was studying for the exam./She said that she is studied for the exam./She told that she studying for the exam.||He didn't study hard, so he failed the test./If he had studied hard, he wouldn't have failed the test./If he studied hard, he wouldn't fail the test./If he had studied hard, he would fail the test./If he has studied hard, he won't fail the test.||It is a pity that I can't speak Japanese./I wish I could speak Japanese./I wish I can speak Japanese./I wish I could have spoken Japanese now./I hope I couldn't speak Japanese.||People say that Vietnamese coffee is delicious./Vietnamese coffee is said to be delicious./Vietnamese coffee says to be delicious./Vietnamese coffee is said being delicious./People are said that Vietnamese coffee is delicious.||She started learning the piano three years ago./She has learnt the piano for three years./She learnt the piano for three years./She has started the piano since three years./She is learning the piano three years ago.||“Don't touch the paintings,” the guide said to us./The guide told us not to touch the paintings./The guide told us to not touching the paintings./The guide said us don't touch the paintings./The guide asked us touching not the paintings.||The test was so difficult that few students passed it./It was such a difficult test that few students passed it./It was so a difficult test that few students passed it./The test was too difficult that few students passed it./It was such difficult test that few students passed it.||Although it rained heavily, they continued the match./Despite the heavy rain, they continued the match./Despite it rained heavily, they continued the match./Although the heavy rain, they continued the match./Because of the heavy rain, they continued the match.]
Q: Choose the sentence CLOSEST in meaning to: {=x0}
A: {=x1}
W: {=x2} || {=x3} || {=x4}
E: Correct: {=x1}

# 10,11,12|1|Unit 5.|TH|Word formation|mc
V: x=[Many young people are concerned about ______ problems such as plastic waste./environmental/environment/environmentally/environmentalist||Her ______ to the project helped the team win the competition./contribution/contribute/contributive/contributor||Online learning offers students more ______ in managing their time./flexibility/flexible/flexibly/flex||Ha Long Bay is famous for its ______ beauty./natural/nature/naturally/naturalist||Smartphones have become an ______ part of our daily life./essential/essence/essentially/essentials||The government encourages the ______ of renewable energy./development/develop/developing/developed||She spoke so ______ that everyone understood her./clearly/clear/clarity/clarify||Japan is well known for its ______ trains, which are rarely late./punctual/punctuality/punctually/punctuate||Volunteering helps students become more ______ and confident./independent/independence/independently/depend||Air ______ in big cities is a serious threat to public health./pollution/pollute/polluted/pollutant||The ______ of the new bridge took three years./construction/construct/constructive/constructively||Artificial intelligence can ______ many repetitive tasks./automate/automatic/automation/automatically||Regular exercise is ______ for both your body and mind./beneficial/benefit/beneficially/beneficiary||The ______ of tropical forests leads to the loss of wildlife./destruction/destroy/destructive/destroyer]
Q: Choose the correct form of the word: {=x0}
A: {=x1}
W: {=x2} || {=x3} || {=x4}
E: {=x0.replace('______','<b>'+x1+'</b>')}

# 10,11,12|1|Unit 20.|NB|Irregular verbs – past forms|mc
V: x=[go/went/gone||see/saw/seen||take/took/taken||write/wrote/written||eat/ate/eaten||drive/drove/driven||give/gave/given||speak/spoke/spoken||break/broke/broken||choose/chose/chosen||fly/flew/flown||grow/grew/grown||know/knew/known||throw/threw/thrown||draw/drew/drawn||begin/began/begun||drink/drank/drunk||swim/swam/swum||sing/sang/sung||ring/rang/rung||ride/rode/ridden||rise/rose/risen||forget/forgot/forgotten||steal/stole/stolen||wear/wore/worn||freeze/froze/frozen||hide/hid/hidden||bite/bit/bitten||fall/fell/fallen||shake/shook/shaken||do/did/done||run/ran/run||become/became/become||buy/bought/bought||teach/taught/taught||catch/caught/caught||think/thought/thought||bring/brought/brought||sell/sold/sold||tell/told/told||feel/felt/felt||keep/kept/kept||sleep/slept/slept||leave/left/left||build/built/built||send/sent/sent||spend/spent/spent||lose/lost/lost||find/found/found||hold/held/held||meet/met/met||understand/understood/understood]
Q: The past simple form of the verb “{=x0}” is
A: {=x1}
W: @x.1
T: The past simple form of “{=x0}” is “{=x1}”.
E: {=x0} – {=x1} – {=x2}.
Q: The past participle of the verb “{=x0}” is
A: {=x2}
W: @x.2
E: {=x0} – {=x1} – {=x2}.

# 10,11,12|1|Unit 21.|NB|Comparatives and superlatives|mc
V: x=[good/better/the best||bad/worse/the worst||big/bigger/the biggest||hot/hotter/the hottest||thin/thinner/the thinnest||happy/happier/the happiest||easy/easier/the easiest||busy/busier/the busiest||early/earlier/the earliest||heavy/heavier/the heaviest||large/larger/the largest||safe/safer/the safest||cheap/cheaper/the cheapest||strong/stronger/the strongest||tall/taller/the tallest||fast/faster/the fastest||beautiful/more beautiful/the most beautiful||expensive/more expensive/the most expensive||important/more important/the most important||interesting/more interesting/the most interesting||difficult/more difficult/the most difficult||comfortable/more comfortable/the most comfortable||careful/more careful/the most careful||famous/more famous/the most famous||useful/more useful/the most useful||dangerous/more dangerous/the most dangerous||little/less/the least||modern/more modern/the most modern]
Q: The comparative form of the adjective “{=x0}” is
A: {=x1}
W: @x.1
T: The comparative form of “{=x0}” is “{=x1}”.
E: {=x0} – {=x1} – {=x2}.
Q: The superlative form of the adjective “{=x0}” is
A: {=x2}
W: @x.2
E: {=x0} – {=x1} – {=x2}.

# 10,11,12|1|Unit 22.|TH|Adjectives and prepositions|mc
V: x=[My brother is very interested ___ astronomy./in||Lan is good ___ playing the piano./at||Many young children are afraid ___ the dark./of||We are proud ___ our school's achievements./of||Hoi An is famous ___ its lantern festival./for||Who is responsible ___ cleaning the classroom today?/for||My grandfather is fond ___ growing bonsai trees./of||She is keen ___ volunteering in her community./on||Are you aware ___ the dangers of plastic pollution?/of||I am tired ___ waiting for the bus every morning./of||The beach is crowded ___ tourists in summer./with||My parents are satisfied ___ my progress at school./with||He is worried ___ his final exam./about||This song is similar ___ the one we heard yesterday./to||Smoking is harmful ___ your health./to||Students should be polite ___ their teachers./to||The museum is full ___ ancient artefacts./of||He is capable ___ solving difficult problems./of||Viet Nam is rich ___ natural resources./in||I am bad ___ remembering names./at]
Q: Choose the correct preposition to complete the sentence: “{=x0}”
A: {=x1}
W: @x.1
T: In the sentence “{=x0}”, the missing word is “{=x1}”.
E: {=x0} → {=x1}.

# 10,11,12|2|Unit 23.|TH|Word formation – nouns from verbs|mc
V: x=[decide/decision||discover/discovery||develop/development||protect/protection||pollute/pollution||educate/education||invent/invention||achieve/achievement||improve/improvement||agree/agreement||arrive/arrival||refuse/refusal||explain/explanation||choose/choice||succeed/success||behave/behaviour||describe/description||compete/competition||communicate/communication||perform/performance||appear/appearance||prefer/preference||apply/application||inform/information||permit/permission||admire/admiration||believe/belief||grow/growth||lose/loss||advise/advice||solve/solution||produce/production||employ/employment||depend/dependence]
Q: Which is the NOUN form of the verb “{=x0}”?
A: {=x1}
W: @x.1
T: The noun form of the verb “{=x0}” is “{=x1}”.
E: {=x0} → {=x1}.
Q: The noun “{=x1}” is formed from which verb?
A: {=x0}
W: @x.0

# 10,11,12|2|Unit 24.|TH|Word formation – adjectives from nouns|mc
V: x=[danger/dangerous||beauty/beautiful||success/successful||environment/environmental||nature/natural||culture/cultural||tradition/traditional||friend/friendly||health/healthy||wealth/wealthy||help/helpful||comfort/comfortable||fame/famous||music/musical||science/scientific||energy/energetic||mystery/mysterious||nation/national||industry/industrial||peace/peaceful||poison/poisonous||sun/sunny||power/powerful||adventure/adventurous||care/careful||luck/lucky||fashion/fashionable||season/seasonal]
Q: Which is the ADJECTIVE formed from the noun “{=x0}”?
A: {=x1}
W: @x.1
T: The adjective formed from the noun “{=x0}” is “{=x1}”.
E: {=x0} → {=x1}.
Q: The adjective “{=x1}” is formed from which noun?
A: {=x0}
W: @x.0

# 10,11,12|1|Unit 25.|TH|Identifying verb tenses|mc
V: x=[She often helps her mother with the housework./present simple||Look! The children are playing in the schoolyard./present continuous||We have lived in Can Tho since 2015./present perfect||They visited Hue last summer./past simple||At 8 p.m. yesterday, I was doing my homework./past continuous||The film had already started before 7 p.m. yesterday./past perfect||My family will visit Ha Long Bay next month, I think./future simple||She has been learning English for five years./present perfect continuous||This time tomorrow, we will be flying to Da Nang./future continuous||By 2030, the city will have built a new metro line./future perfect||Water boils at 100°C./present simple||Mr Nam has just finished his report./present perfect||At the moment, my father is cooking dinner./present continuous||We have never seen such a beautiful sunset./present perfect||Two years ago, my class planted fifty trees in the park./past simple||The sun rises in the east./present simple||I'm sure you will pass the exam./future simple||While my mother was cooking, I was cleaning the floor./past continuous]
Q: Which tense is mainly used in the sentence: “{=x0}”
A: {=x1}
W: @x.1
T: The sentence “{=x0}” is mainly in the {=x1} tense.
E: {=x0} → {=x1}.

# 10,11,12|2|Unit 26.|TH|Phrasal verbs – meaning|mc
V: x=[look after/take care of||give up/stop doing something||turn on/start a device by pressing a switch||turn off/stop a device by pressing a switch||look up/find information in a dictionary or on the Internet||put off/postpone||carry on/continue||find out/discover a fact or piece of information||set up/establish a company or an organisation||get on with/have a good relationship with||run out of/have no more of something||bring up/raise a child||come across/find or meet by chance||pick up/collect someone or something||look forward to/wait for something with pleasure||call off/cancel an event||fill in/complete a form||break down/stop working (of a machine)||grow up/become an adult||set off/start a journey||cut down on/reduce the amount of||deal with/handle a problem or situation||take up/start a new hobby or activity||turn down/refuse an offer or a request||put on/dress yourself in clothes||try on/put on clothes to see if they fit||look for/search for]
Q: The phrasal verb “{=x0}” means
A: {=x1}
W: @x.1
T: The phrasal verb “{=x0}” means “{=x1}”.
E: {=x0}: {=x1}.
Q: Which phrasal verb means “{=x1}”?
A: {=x0}
W: @x.0

# 10,11,12|2|Unit 27.|TH|Negative prefixes (un-, in-, im-, il-, ir-, dis-)|mc
V: x=[happy/unhappy||possible/impossible||legal/illegal||regular/irregular||responsible/irresponsible||honest/dishonest||agree/disagree||polite/impolite||patient/impatient||correct/incorrect||lucky/unlucky||kind/unkind||comfortable/uncomfortable||mature/immature||logical/illogical||appear/disappear||like/dislike||employed/unemployed||perfect/imperfect||literate/illiterate||relevant/irrelevant||formal/informal||complete/incomplete||fair/unfair||connect/disconnect||healthy/unhealthy]
Q: Which word is the OPPOSITE of “{=x0}”, formed by adding a prefix?
A: {=x1}
W: @x.1
T: Adding a prefix to “{=x0}” gives its opposite “{=x1}”.
E: {=x0} → {=x1}.
Q: The word “{=x1}” is the opposite of which word?
A: {=x0}
W: @x.0
`,
};
