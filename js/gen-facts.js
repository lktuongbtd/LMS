/* LMS LKT – gen-facts.js: KHO KIẾN THỨC THEO CHƯƠNG (GDPT 2018 – bộ Kết nối tri thức)
 * Mỗi dòng: lớp|chỉ số chương|nhóm|nội dung hỏi|đáp án[|tiền tố bài]
 * • Nội dung có dấu “…” thì đáp án điền vào chỗ “…”; nếu không, câu khẳng định là “<nội dung> là <đáp án>.”
 * • Nhóm (cột 3): các đáp án cùng nhóm dùng làm phương án nhiễu cho nhau; nhóm “so” là số liệu (sinh câu trả lời ngắn).
 * Giáo viên có thể bổ sung dòng mới – hệ thống tự sinh thêm câu hỏi và bài ôn lí thuyết. */
'use strict';
const GEN_FACTS = {
li: String.raw`10|2|dv|Đơn vị của lực trong hệ SI|newton (N)|Bài 15.
10|1|dv|Đơn vị của gia tốc trong hệ SI|mét trên giây bình phương (m/s²)|Bài 8.
10|3|dv|Đơn vị của công suất trong hệ SI|oát (W)|Bài 24.
10|3|dv|Đơn vị của công trong hệ SI|jun (J)|Bài 23.
10|4|dv|Đơn vị của động lượng trong hệ SI|kilôgam mét trên giây (kg·m/s)|Bài 28.
10|6|dv|Đơn vị của áp suất trong hệ SI|pascal (Pa)|Bài 34.
10|5|dv|Đơn vị của tốc độ góc|radian trên giây (rad/s)|Bài 31.
11|2|dv|Đơn vị của cường độ điện trường|vôn trên mét (V/m)|Bài 17.
11|2|dv|Đơn vị của điện dung|fara (F)|Bài 21.
11|3|dv|Đơn vị của điện trở|ôm (Ω)|Bài 23.
11|3|dv|Đơn vị của cường độ dòng điện|ampe (A)|Bài 22.
11|0|dv|Đơn vị của tần số|héc (Hz)|Bài 2.
12|2|dv|Đơn vị của cảm ứng từ|tesla (T)|Bài 15.
12|2|dv|Đơn vị của từ thông|vêbe (Wb)|Bài 16.
12|0|dv|Đơn vị của nhiệt dung riêng|jun trên kilôgam kelvin (J/(kg·K))|Bài 4.
12|3|dv|Đơn vị của độ phóng xạ|becơren (Bq)|Bài 23.
10|1|ct|Công thức tính vận tốc trong chuyển động thẳng biến đổi đều|$v=v_0+at$|Bài 9.
10|1|ct|Công thức liên hệ giữa vận tốc, gia tốc và quãng đường trong chuyển động thẳng biến đổi đều|$v^2-v_0^2=2as$|Bài 9.
10|1|ct|Công thức tính quãng đường của vật rơi tự do (thả không vận tốc đầu)|$s=\dfrac12gt^2$|Bài 10.
10|2|ct|Biểu thức của định luật 2 Newton|$\vec F=m\vec a$|Bài 15.
10|2|ct|Công thức tính độ lớn lực ma sát trượt|$F_{ms}=\mu N$|Bài 18.
10|3|ct|Công thức tính động năng|$W_{\text{đ}}=\dfrac12mv^2$|Bài 25.
10|3|ct|Công thức tính thế năng trọng trường|$W_t=mgh$|Bài 25.
10|3|ct|Công thức tính công của lực không đổi|$A=Fs\cos\alpha$|Bài 23.
10|4|ct|Công thức tính động lượng|$\vec p=m\vec v$|Bài 28.
10|5|ct|Công thức tính gia tốc hướng tâm|$a_{ht}=\dfrac{v^2}{r}=\omega^2r$|Bài 32.
10|6|ct|Công thức tính áp suất chất lỏng tại độ sâu $h$|$p=p_a+\rho gh$|Bài 34.
11|0|ct|Phương trình li độ của dao động điều hoà|$x=A\cos(\omega t+\varphi)$|Bài 2.
11|0|ct|Công thức tính chu kì của con lắc lò xo|$T=2\pi\sqrt{\dfrac{m}{k}}$|Bài 5.
11|1|ct|Công thức liên hệ giữa bước sóng, tốc độ truyền sóng và tần số|$\lambda=\dfrac{v}{f}$|Bài 8.
11|2|ct|Biểu thức định luật Coulomb trong chân không|$F=k\dfrac{\lvert q_1q_2\rvert}{r^2}$|Bài 16.
11|2|ct|Công thức tính năng lượng của tụ điện|$W=\dfrac12CU^2$|Bài 21.
11|3|ct|Biểu thức định luật Ohm cho đoạn mạch chỉ có điện trở|$I=\dfrac{U}{R}$|Bài 23.
11|3|ct|Công thức tính công suất điện của đoạn mạch|$P=UI$|Bài 25.
12|0|ct|Công thức tính nhiệt lượng vật thu vào khi nóng lên|$Q=mc\Delta t$|Bài 4.
12|0|ct|Biểu thức định luật 1 của nhiệt động lực học|$\Delta U=A+Q$|Bài 2.
12|1|ct|Phương trình trạng thái của khí lí tưởng|$\dfrac{pV}{T}=\text{hằng số}$|Bài 11.
12|1|ct|Biểu thức định luật Boyle (quá trình đẳng nhiệt)|$pV=\text{hằng số}$|Bài 9.
12|2|ct|Công thức tính lực từ tác dụng lên đoạn dây dẫn mang dòng điện|$F=BIl\sin\alpha$|Bài 15.
12|2|ct|Công thức tính từ thông qua diện tích $S$|$\Phi=BS\cos\alpha$|Bài 16.
12|3|ct|Biểu thức định luật phóng xạ|$N=N_0\cdot2^{-\frac{t}{T}}$|Bài 23.
12|3|ct|Hệ thức Einstein về năng lượng nghỉ|$E=mc^2$|Bài 22.
10|2|kn|Tính chất của mọi vật có xu hướng bảo toàn vận tốc cả về hướng và độ lớn|quán tính|Bài 14.
10|2|kn|Lực xuất hiện khi một vật trượt trên bề mặt vật khác và cản trở chuyển động|lực ma sát trượt|Bài 18.
10|1|kn|Chuyển động của vật chỉ dưới tác dụng của trọng lực|sự rơi tự do|Bài 10.
10|3|kn|Đại lượng đặc trưng cho tốc độ thực hiện công|công suất|Bài 24.
10|4|kn|Va chạm mà sau va chạm hai vật dính vào nhau, chuyển động cùng vận tốc|va chạm mềm|Bài 29.
11|0|kn|Hiện tượng biên độ dao động cưỡng bức đạt cực đại khi tần số lực cưỡng bức bằng tần số riêng|cộng hưởng|Bài 6.
11|0|kn|Dao động có biên độ giảm dần theo thời gian|dao động tắt dần|Bài 6.
11|1|kn|Hiện tượng hai sóng kết hợp gặp nhau tạo ra các điểm dao động cực đại, cực tiểu xen kẽ|giao thoa sóng|Bài 12.
11|1|kn|Sóng có phương dao động vuông góc với phương truyền sóng|sóng ngang|Bài 9.
11|1|kn|Sóng có phương dao động trùng với phương truyền sóng|sóng dọc|Bài 9.
11|1|kn|Sóng truyền trên sợi dây có các điểm nút và điểm bụng cố định|sóng dừng|Bài 13.
12|2|kn|Hiện tượng xuất hiện dòng điện trong mạch kín khi từ thông qua mạch biến thiên|cảm ứng điện từ|Bài 16.
12|3|kn|Quá trình hạt nhân không bền tự phát phân rã và phát ra tia phóng xạ|hiện tượng phóng xạ|Bài 23.
12|0|kn|Quá trình chuyển từ thể rắn sang thể lỏng|sự nóng chảy|Bài 1.
12|0|kn|Quá trình chuyển từ thể lỏng sang thể khí xảy ra ở bề mặt chất lỏng|sự bay hơi|Bài 1.
12|3|kn|Phản ứng trong đó một hạt nhân nặng vỡ thành hai hạt nhân nhẹ hơn|phản ứng phân hạch|Bài 22.
12|3|kn|Phản ứng trong đó hai hạt nhân nhẹ kết hợp thành hạt nhân nặng hơn|phản ứng nhiệt hạch|Bài 22.
12|1|kn|Quá trình biến đổi trạng thái khi nhiệt độ được giữ không đổi|quá trình đẳng nhiệt|Bài 9.
12|1|kn|Quá trình biến đổi trạng thái khi áp suất được giữ không đổi|quá trình đẳng áp|Bài 10.
12|0|so|Nhiệt độ sôi của nước ở áp suất tiêu chuẩn (°C)|100|Bài 3.
12|0|so|Nhiệt độ nóng chảy của nước đá ở áp suất tiêu chuẩn (°C)|0|Bài 3.
12|0|so|Nhiệt độ 0 K ứng với bao nhiêu độ C (làm tròn hàng đơn vị)|-273|Bài 3.
12|0|so|Nhiệt dung riêng của nước (J/kg·K)|4200|Bài 4.
10|1|so|Gia tốc rơi tự do gần mặt đất thường lấy gần đúng bằng bao nhiêu m/s² (làm tròn hàng đơn vị)|10|Bài 10.
11|1|so|Tần số âm thấp nhất tai người nghe được (Hz)|16|Bài 9.
11|1|so|Tần số âm cao nhất tai người nghe được (Hz)|20000|Bài 9.`,

hoa: String.raw`10|0|kn|Hạt mang điện tích dương trong hạt nhân nguyên tử|proton|Bài 1.
10|0|kn|Hạt không mang điện trong hạt nhân nguyên tử|neutron|Bài 1.
10|0|kn|Hạt mang điện tích âm chuyển động xung quanh hạt nhân|electron|Bài 1.
10|0|kn|Những nguyên tử có cùng số proton nhưng khác số neutron|đồng vị|Bài 2.
10|1|kn|Đại lượng đặc trưng cho khả năng hút electron của nguyên tử khi tạo liên kết|độ âm điện|Bài 6.
10|2|kn|Liên kết hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu|liên kết ion|Bài 11.
10|2|kn|Liên kết hình thành bởi một hay nhiều cặp electron dùng chung|liên kết cộng hoá trị|Bài 12.
10|3|kn|Chất nhường electron trong phản ứng oxi hoá – khử|chất khử|Bài 15.
10|3|kn|Chất nhận electron trong phản ứng oxi hoá – khử|chất oxi hoá|Bài 15.
10|5|kn|Chất làm tăng tốc độ phản ứng nhưng không bị tiêu hao sau phản ứng|chất xúc tác|Bài 19.
10|4|kn|Phản ứng giải phóng năng lượng dưới dạng nhiệt ra môi trường|phản ứng toả nhiệt|Bài 17.
11|0|kn|Trạng thái của phản ứng thuận nghịch khi tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch|cân bằng hoá học|Bài 1.
11|2|kn|Những hợp chất có thành phần phân tử hơn kém nhau một hay nhiều nhóm CH₂ và có tính chất hoá học tương tự|chất đồng đẳng|Bài 13.
11|2|kn|Những hợp chất khác nhau nhưng có cùng công thức phân tử|chất đồng phân|Bài 13.
12|3|kn|Quá trình kết hợp nhiều phân tử nhỏ (monomer) giống nhau hoặc tương tự thành phân tử lớn|phản ứng trùng hợp|Bài 12.
12|5|kn|Sự phá huỷ kim loại do tác dụng hoá học hoặc điện hoá của môi trường|sự ăn mòn kim loại|Bài 22.
12|0|kn|Phản ứng thuỷ phân chất béo trong môi trường kiềm|phản ứng xà phòng hoá|Bài 1.
12|4|kn|Quá trình oxi hoá – khử xảy ra trên bề mặt điện cực khi có dòng điện một chiều đi qua chất điện li|sự điện phân|Bài 16.
12|5|kn|Vật liệu gồm kim loại cơ bản và một số kim loại hoặc phi kim khác|hợp kim|Bài 21.
10|6|ct|Công thức hoá học của muối ăn|NaCl|Bài 22.
10|6|ct|Công thức hoá học của hydrochloric acid|HCl|Bài 22.
11|1|ct|Công thức hoá học của ammonia|NH₃|Bài 5.
11|1|ct|Công thức hoá học của sulfuric acid|H₂SO₄|Bài 8.
11|1|ct|Công thức hoá học của nitric acid|HNO₃|Bài 6.
11|3|ct|Công thức phân tử của methane|CH₄|Bài 15.
11|3|ct|Công thức phân tử của ethylene|C₂H₄|Bài 16.
11|3|ct|Công thức phân tử của acetylene|C₂H₂|Bài 16.
11|3|ct|Công thức phân tử của benzene|C₆H₆|Bài 17.
11|4|ct|Công thức cấu tạo thu gọn của ethanol|C₂H₅OH|Bài 20.
11|5|ct|Công thức cấu tạo thu gọn của acetic acid|CH₃COOH|Bài 24.
12|1|ct|Công thức phân tử của glucose|C₆H₁₂O₆|Bài 4.
12|1|ct|Công thức phân tử của saccharose|C₁₂H₂₂O₁₁|Bài 5.
12|6|ct|Công thức hoá học của đá vôi (calcium carbonate)|CaCO₃|Bài 25.
12|6|ct|Công thức hoá học của xút ăn da (sodium hydroxide)|NaOH|Bài 24.
11|3|ud|Khí dùng để kích thích quả mau chín|ethylene|Bài 16.
12|1|ud|Chất có nhiều trong quả nho chín, còn gọi là đường nho|glucose|Bài 4.
12|1|ud|Chất có nhiều trong cây mía, củ cải đường|saccharose|Bài 5.
12|1|ud|Thành phần chính của bông, gỗ, giấy|cellulose|Bài 6.
12|1|ud|Chất tạo màu xanh tím với dung dịch iodine|tinh bột|Bài 6.
12|5|ud|Kim loại dẫn điện tốt nhất|bạc (Ag)|Bài 19.
12|5|ud|Kim loại có nhiệt độ nóng chảy cao nhất, dùng làm dây tóc bóng đèn sợi đốt|tungsten (W)|Bài 19.
12|5|ud|Kim loại ở thể lỏng ở điều kiện thường|thuỷ ngân (Hg)|Bài 19.
12|5|ud|Kim loại nhẹ, bền, dùng làm vỏ máy bay, khung cửa|nhôm (Al)|Bài 19.
10|6|ud|Halogen ở thể lỏng, màu nâu đỏ ở điều kiện thường|bromine|Bài 21.
10|6|ud|Halogen dùng để khử trùng nước sinh hoạt|chlorine|Bài 21.
12|3|ud|Polymer dùng làm ống dẫn nước, vỏ bọc dây điện|PVC|Bài 13.
12|3|ud|Polymer dùng làm túi đựng thực phẩm, màng bọc|polyethylene (PE)|Bài 13.
10|0|so|Số electron tối đa trên một orbital|2|Bài 3.
10|0|so|Số electron tối đa của lớp thứ hai (lớp L)|8|Bài 3.
10|1|so|Số chu kì trong bảng tuần hoàn|7|Bài 5.
10|1|so|Số electron lớp ngoài cùng của nguyên tử các nguyên tố nhóm VIIA|7|Bài 5.
10|2|so|Theo quy tắc octet, nguyên tử có xu hướng đạt bao nhiêu electron ở lớp ngoài cùng|8|Bài 10.
11|0|so|pH của nước nguyên chất ở 25 °C|7|Bài 2.
12|6|so|Số electron lớp ngoài cùng của nguyên tử kim loại kiềm (nhóm IA)|1|Bài 24.
12|6|so|Số electron lớp ngoài cùng của nguyên tử kim loại nhóm IIA|2|Bài 25.`,

sinh: String.raw`10|2|bq|Bào quan thực hiện quang hợp ở tế bào thực vật|lục lạp|Bài 8.
10|2|bq|Bào quan là nơi diễn ra hô hấp tế bào, tạo nhiều ATP|ti thể|Bài 8.
10|2|bq|Bào quan tổng hợp protein|ribosome|Bài 8.
10|2|bq|Bào quan chứa nhiều enzyme thuỷ phân, phân giải chất thải trong tế bào|lysosome|Bài 8.
10|2|bq|Bào quan chế biến, đóng gói và phân phối sản phẩm của tế bào|bộ máy Golgi|Bài 8.
10|2|bq|Cấu trúc chứa vật chất di truyền, điều khiển mọi hoạt động của tế bào nhân thực|nhân tế bào|Bài 8.
10|3|bq|Cấu trúc bao bọc tế bào, kiểm soát sự trao đổi chất ra vào tế bào|màng sinh chất|Bài 10.
10|1|dp|Đơn phân cấu tạo nên protein|amino acid|Bài 6.
10|1|dp|Đơn phân cấu tạo nên DNA|nucleotide|Bài 6.
10|1|dp|Đơn phân cấu tạo nên tinh bột và cellulose|glucose|Bài 6.
10|1|dp|Thành phần cấu tạo nên phân tử mỡ (triglyceride)|glycerol và acid béo|Bài 6.
10|3|kn|Hình thức vận chuyển các chất qua màng từ nơi có nồng độ cao đến nơi có nồng độ thấp, không tiêu tốn năng lượng|vận chuyển thụ động|Bài 10.
10|3|kn|Hình thức vận chuyển các chất ngược chiều gradient nồng độ, tiêu tốn ATP|vận chuyển chủ động|Bài 10.
10|5|kn|Hình thức phân bào tạo ra hai tế bào con có bộ nhiễm sắc thể giống tế bào mẹ|nguyên phân|Bài 16.
10|5|kn|Hình thức phân bào tạo ra giao tử có bộ nhiễm sắc thể giảm đi một nửa|giảm phân|Bài 17.
10|4|kn|Quá trình chuyển hoá năng lượng ánh sáng thành năng lượng hoá học tích luỹ trong chất hữu cơ|quang hợp|Bài 14.
10|4|kn|Quá trình phân giải chất hữu cơ, giải phóng năng lượng dưới dạng ATP|hô hấp tế bào|Bài 14.
10|6|kn|Dạng sống chưa có cấu tạo tế bào, kí sinh nội bào bắt buộc|virus|Bài 24.
10|6|kn|Quá trình chuyển hoá đường thành acid lactic nhờ vi khuẩn|lên men lactic|Bài 22.
11|0|kn|Quá trình mất nước qua bề mặt lá dưới dạng hơi|thoát hơi nước|Bài 2.
11|1|kn|Phản ứng của cơ thể trả lời kích thích thông qua hệ thần kinh|phản xạ|Bài 14.
11|1|kn|Chuỗi phản ứng của động vật trả lời kích thích từ môi trường, giúp động vật tồn tại và phát triển|tập tính|Bài 15.
11|3|kn|Hình thức sinh sản không có sự hợp nhất giữa giao tử đực và giao tử cái|sinh sản vô tính|Bài 20.
11|2|kn|Sự gia tăng kích thước và khối lượng cơ thể|sinh trưởng|Bài 17.
12|0|kn|Những biến đổi trong cấu trúc của gene|đột biến gene|Bài 4.
12|0|kn|Quá trình tổng hợp RNA dựa trên mạch khuôn của gene|phiên mã|Bài 2.
12|0|kn|Quá trình tổng hợp chuỗi polypeptide dựa trên thông tin di truyền trên mRNA|dịch mã|Bài 2.
12|0|kn|Quá trình tạo ra hai phân tử DNA giống hệt phân tử DNA ban đầu|tái bản DNA|Bài 1.
12|1|kn|Hiện tượng các gene nằm trên cùng một nhiễm sắc thể di truyền cùng nhau|liên kết gene|Bài 10.
12|3|kn|Quá trình làm biến đổi tần số allele và thành phần kiểu gene của quần thể|tiến hoá nhỏ|Bài 19.
12|4|kn|Tập hợp các cá thể cùng loài, cùng sống trong một khoảng không gian và thời gian xác định, có khả năng sinh sản tạo thế hệ mới|quần thể sinh vật|Bài 23.
12|4|kn|Tập hợp các quần thể sinh vật khác loài cùng sống trong một không gian và thời gian xác định|quần xã sinh vật|Bài 24.
12|4|kn|Hệ thống gồm quần xã sinh vật và sinh cảnh của nó|hệ sinh thái|Bài 25.
12|4|kn|Dãy các loài sinh vật có quan hệ dinh dưỡng, loài trước là thức ăn của loài sau|chuỗi thức ăn|Bài 25.
12|4|kn|Sự phát triển đáp ứng nhu cầu hiện tại mà không làm tổn hại khả năng đáp ứng nhu cầu của thế hệ tương lai|phát triển bền vững|Bài 28.
12|3|kn|Cơ quan có cùng nguồn gốc nhưng có thể thực hiện chức năng khác nhau|cơ quan tương đồng|Bài 17.
10|5|so|Số tế bào con được tạo ra từ một tế bào sau một lần giảm phân|4|Bài 17.
12|1|so|Số nhiễm sắc thể trong tế bào sinh dưỡng bình thường của người (2n)|46|Bài 6.
11|0|so|Số ngăn của tim người|4|Bài 8.
12|0|so|Số loại nucleotide cấu tạo nên DNA|4|Bài 1.
10|1|so|Số loại amino acid phổ biến cấu tạo nên protein|20|Bài 6.
12|0|so|Số nucleotide tạo thành một bộ ba mã hoá (codon)|3|Bài 2.
11|0|kn|Con đường thoát hơi nước chủ yếu ở lá cây là …|qua khí khổng|Bài 2.
11|0|kn|Sắc tố quang hợp chủ yếu, hấp thụ mạnh ánh sáng đỏ và xanh tím là …|diệp lục|Bài 3.
11|0|kn|Cơ quan trao đổi khí của cá là …|mang|Bài 7.
11|0|kn|Kiểu hệ tuần hoàn của chim và thú là …|hệ tuần hoàn kép|Bài 8.
11|1|kn|Sự vận động sinh trưởng của cây hướng về phía nguồn sáng gọi là …|hướng sáng|Bài 13.
11|2|kn|Hormone thực vật kích thích quả chín là …|ethylene|Bài 17.
11|2|kn|Hormone do tuyến yên tiết ra, kích thích sinh trưởng ở người là …|hormone sinh trưởng (GH)|Bài 18.
11|3|kn|Hình thức nhân giống bằng cách cắt một đoạn thân, cành đem trồng là …|giâm cành|Bài 20.`,

dia: String.raw`10|1|hq|Hiện tượng ngày đêm luân phiên là hệ quả của …|chuyển động tự quay quanh trục của Trái Đất|Bài 6.
10|1|hq|Hiện tượng các mùa trong năm là hệ quả của …|chuyển động quanh Mặt Trời của Trái Đất với trục nghiêng không đổi|Bài 6.
10|2|hq|Động đất, núi lửa chủ yếu do tác động của …|nội lực|Bài 7.
10|2|hq|Quá trình phong hoá, bóc mòn, vận chuyển, bồi tụ do tác động của …|ngoại lực|Bài 8.
10|4|hq|Hiện tượng thuỷ triều chủ yếu do sức hút của …|Mặt Trăng và Mặt Trời|Bài 14.
10|3|hq|Mưa nhiều ở sườn núi đón gió là do …|không khí ẩm bị đẩy lên cao, lạnh đi và ngưng tụ|Bài 11.
10|0|kn|Phương pháp biểu hiện các đối tượng phân bố theo những điểm cụ thể bằng các kí hiệu|phương pháp kí hiệu|Bài 2.
10|0|kn|Phương pháp biểu hiện sự di chuyển của các đối tượng địa lí bằng các mũi tên|phương pháp kí hiệu đường chuyển động|Bài 2.
10|0|kn|Phương pháp biểu hiện giá trị tổng cộng của đối tượng trên các đơn vị lãnh thổ bằng biểu đồ đặt trong đơn vị đó|phương pháp bản đồ – biểu đồ|Bài 2.
10|3|kn|Tầng khí quyển sát mặt đất, tập trung khoảng 80% khối lượng không khí|tầng đối lưu|Bài 9.
10|3|kn|Gió thổi quanh năm từ áp cao cận chí tuyến về áp thấp xích đạo|gió Mậu dịch|Bài 10.
10|3|kn|Gió thổi theo mùa, hướng gió ở hai mùa ngược nhau|gió mùa|Bài 10.
10|6|kn|Sự thay đổi có quy luật của các thành phần địa lí theo vĩ độ|quy luật địa đới|Bài 19.
10|7|kn|Quá trình tăng tỉ lệ dân thành thị và phổ biến lối sống thành thị|đô thị hoá|Bài 21.
10|7|kn|Hiệu số giữa tỉ suất sinh thô và tỉ suất tử thô|tỉ suất gia tăng dân số tự nhiên|Bài 20.
10|8|kn|Tổng giá trị sản phẩm và dịch vụ cuối cùng được tạo ra trong lãnh thổ một quốc gia trong một năm|tổng sản phẩm trong nước (GDP)|Bài 23.
11|0|kn|Quá trình liên kết giữa các quốc gia về kinh tế, văn hoá, khoa học trên phạm vi toàn thế giới|toàn cầu hoá|Bài 2.
12|0|kn|Kiểu khí hậu đặc trưng của Việt Nam|nhiệt đới ẩm gió mùa|Bài 2.
12|3|vg|Vùng có diện tích và sản lượng lúa lớn nhất nước ta là …|Đồng bằng sông Cửu Long|Bài 26.
12|3|vg|Vùng trồng cà phê lớn nhất nước ta là …|Tây Nguyên|Bài 24.
12|3|vg|Vùng có giá trị sản xuất công nghiệp lớn nhất nước ta là …|Đông Nam Bộ|Bài 25.
12|3|vg|Vùng có thế mạnh khai thác than đá lớn nhất nước ta là …|Trung du và miền núi Bắc Bộ|Bài 20.
12|3|vg|Vùng có mật độ dân số cao nhất nước ta là …|Đồng bằng sông Hồng|Bài 21.
12|3|vg|Vùng nổi tiếng với nghề làm muối Sa Huỳnh, Cà Ná là …|Duyên hải Nam Trung Bộ|Bài 23.
12|3|vg|Vùng có thế mạnh phát triển thuỷ điện lớn nhất nước ta là …|Trung du và miền núi Bắc Bộ|Bài 20.
12|0|vn|Đỉnh núi cao nhất Việt Nam là …|Phan-xi-păng|Bài 1.
12|0|vn|Quần đảo Hoàng Sa thuộc thành phố …|Đà Nẵng|Bài 1.
12|0|vn|Quần đảo Trường Sa thuộc tỉnh …|Khánh Hoà|Bài 1.
12|0|vn|Sông dài nhất chảy qua lãnh thổ Việt Nam là …|sông Mê Công|Bài 3.
11|5|qg|Quốc gia có nền kinh tế lớn nhất thế giới (theo GDP danh nghĩa) là …|Hoa Kỳ|Bài 16.
11|6|qg|Quốc gia có diện tích lãnh thổ lớn nhất thế giới là …|Liên bang Nga|Bài 18.
11|8|qg|Quốc gia có số dân đứng thứ hai thế giới (sau Ấn Độ) là …|Trung Quốc|Bài 23.
11|7|qg|Quốc gia quần đảo ở Đông Á thường xuyên chịu động đất, sóng thần là …|Nhật Bản|Bài 20.
11|9|qg|Quốc gia chiếm trọn một lục địa là …|Ô-xtrây-li-a|Bài 26.
11|3|qg|Quốc gia duy nhất ở Đông Nam Á không giáp biển là …|Lào|Bài 10.
12|0|so|Theo Nghị quyết của Quốc hội năm 2025, cả nước có bao nhiêu đơn vị hành chính cấp tỉnh?|34|Bài 1.
12|0|so|Chiều dài đường bờ biển nước ta khoảng bao nhiêu km?|3260|Bài 1.
11|3|so|Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập năm nào?|1967|Bài 11.
11|3|so|Việt Nam gia nhập ASEAN năm nào?|1995|Bài 11.
10|1|so|Bề mặt Trái Đất được chia thành bao nhiêu múi giờ?|24|Bài 6.
12|0|so|Việt Nam nằm chủ yếu trong múi giờ số mấy?|7|Bài 1.
11|2|kn|Đồng tiền chung được nhiều nước Liên minh châu Âu sử dụng là …|euro (€)|Bài 8.
11|2|kn|Nhiều cơ quan đầu não của Liên minh châu Âu đặt trụ sở tại …|Brúc-xen (Bỉ)|Bài 8.
11|4|kn|Khu vực có trữ lượng dầu mỏ lớn nhất thế giới là …|Tây Nam Á|Bài 13.
11|1|kn|Đồng bằng rộng lớn nhất ở khu vực Mỹ La-tinh là …|đồng bằng A-ma-dôn|Bài 6.
11|7|kn|Nơi các dòng biển nóng và lạnh gặp nhau ở vùng biển Nhật Bản tạo nên …|các ngư trường lớn|Bài 20.
11|8|kn|Hai đặc khu hành chính của Trung Quốc là …|Hồng Công và Ma Cao|Bài 23.
11|5|kn|Thủ đô của Hoa Kỳ là …|Oa-sinh-tơn|Bài 15.
11|6|kn|Thủ đô của Liên bang Nga là …|Mát-xcơ-va|Bài 18.
11|9|kn|Quốc gia có nền kinh tế phát triển nhất châu Phi, giàu khoáng sản vàng, kim cương là …|Cộng hoà Nam Phi|Bài 28.`,

su: String.raw`10|0|kn|Những gì đã diễn ra trong quá khứ, tồn tại khách quan, không phụ thuộc vào ý muốn của con người|hiện thực lịch sử|Bài 1.
10|0|kn|Những hiểu biết của con người về quá khứ được trình bày theo những cách khác nhau|nhận thức lịch sử|Bài 1.
10|1|chu|Chữ viết của người Lưỡng Hà cổ đại là …|chữ hình nêm|Bài 4.
10|1|chu|Chữ viết của người Ai Cập cổ đại là …|chữ tượng hình|Bài 4.
10|1|chu|Hệ chữ cái được người La Mã hoàn thiện và ngày nay dùng phổ biến là …|chữ Latinh|Bài 5.
10|1|chu|Chữ viết cổ phổ biến của người Ấn Độ là …|chữ Phạn|Bài 4.
10|1|nuoc|Bốn phát minh kĩ thuật lớn (giấy, kĩ thuật in, la bàn, thuốc súng) thuộc về nền văn minh …|Trung Hoa|Bài 4.
10|1|nuoc|Đạo Phật và đạo Hin-đu ra đời ở …|Ấn Độ|Bài 4.
10|1|nuoc|Nền dân chủ chủ nô ra đời ở thành bang A-ten thuộc …|Hy Lạp|Bài 5.
10|1|nuoc|Đấu trường Cô-li-dê là công trình kiến trúc tiêu biểu của …|La Mã|Bài 5.
10|1|nuoc|Kim tự tháp là công trình kiến trúc tiêu biểu của …|Ai Cập|Bài 4.
10|4|kn|Nhà nước đầu tiên của người Việt là …|Văn Lang|Bài 9.
10|4|kn|Kinh đô của nhà nước Âu Lạc đặt ở …|Cổ Loa|Bài 9.
10|4|trieu|Văn Miếu – Quốc Tử Giám được xây dựng dưới triều …|Lý|Bài 10.
10|4|trieu|Bộ luật Hồng Đức (Quốc triều hình luật) được ban hành dưới triều …|Lê sơ|Bài 10.
10|4|trieu|Ba lần kháng chiến chống quân Mông – Nguyên giành thắng lợi dưới triều …|Trần|Bài 10.
10|4|trieu|Bộ Hoàng Việt luật lệ được ban hành dưới triều …|Nguyễn|Bài 10.
11|4|trieu|Tiền giấy “Thông bảo hội sao” được phát hành dưới thời …|nhà Hồ|Bài 9.
10|2|kn|Cách mạng công nghiệp lần thứ nhất gắn liền với phát minh …|máy hơi nước|Bài 6.
10|2|kn|Cách mạng công nghiệp lần thứ hai gắn liền với việc sử dụng rộng rãi …|năng lượng điện và động cơ đốt trong|Bài 6.
10|2|kn|Cách mạng công nghiệp lần thứ tư gắn liền với …|trí tuệ nhân tạo, Internet vạn vật, dữ liệu lớn|Bài 7.
10|5|kn|Số dân tộc cùng sinh sống trên lãnh thổ Việt Nam là …|54 dân tộc|Bài 11.
12|0|kn|Tổ chức quốc tế lớn nhất hành tinh, thành lập năm 1945 với mục tiêu duy trì hoà bình và an ninh thế giới là …|Liên hợp quốc|Bài 1.
12|5|kn|Tác phẩm “Đường Kách mệnh” tập hợp các bài giảng của Nguyễn Ái Quốc cho các lớp huấn luyện cán bộ ở …|Quảng Châu (Trung Quốc)|Bài 14.
12|3|kn|Đường lối Đổi mới đất nước được đề ra tại …|Đại hội đại biểu toàn quốc lần thứ VI của Đảng (12-1986)|Bài 10.
12|2|kn|Đường lối kháng chiến chống thực dân Pháp (1945 – 1954) của Đảng là …|toàn dân, toàn diện, trường kì, tự lực cánh sinh|Bài 7.
11|0|cm|Cuộc cách mạng tư sản đầu tiên trên thế giới (thế kỉ XVI) là …|Cách mạng Hà Lan|Bài 1.
11|0|cm|Cuộc cách mạng tư sản diễn ra ở thế kỉ XVII, mở đầu thời kì lịch sử cận đại là …|Cách mạng tư sản Anh|Bài 1.
11|0|cm|Cuộc cách mạng tư sản được coi là “cuộc đại cách mạng”, diễn ra cuối thế kỉ XVIII là …|Cách mạng tư sản Pháp|Bài 1.
11|0|cm|Cuộc chiến tranh dẫn tới sự ra đời của Hợp chúng quốc Hoa Kỳ là …|Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ|Bài 1.
11|1|kn|Nhà nước xã hội chủ nghĩa đầu tiên trên thế giới ra đời sau Cách mạng tháng Mười Nga là …|Nhà nước Xô viết|Bài 3.
11|2|kn|Quốc gia duy nhất ở Đông Nam Á không trở thành thuộc địa của thực dân phương Tây là …|Xiêm (Thái Lan)|Bài 5.
11|3|nv|Người lãnh đạo cuộc kháng chiến chống quân Nam Hán năm 938 là …|Ngô Quyền|Bài 7.
11|3|nv|Người lãnh đạo cuộc khởi nghĩa Lam Sơn (1418 – 1427) là …|Lê Lợi|Bài 8.
11|3|nv|Người chỉ huy cuộc kháng chiến chống Tống (1075 – 1077) thời Lý là …|Lý Thường Kiệt|Bài 7.
11|3|nv|Người lãnh đạo cuộc đại phá quân Thanh năm 1789 là …|Quang Trung (Nguyễn Huệ)|Bài 8.
11|3|nv|Vị tướng tài ba chỉ huy kháng chiến chống quân Mông – Nguyên, tác giả “Hịch tướng sĩ” là …|Trần Quốc Tuấn (Trần Hưng Đạo)|Bài 7.
11|4|trieu|Cuộc cải cách chia cả nước thành 13 đạo thừa tuyên diễn ra dưới triều …|Lê sơ (vua Lê Thánh Tông)|Bài 10.
11|4|trieu|Cuộc cải cách hành chính chia cả nước thành 30 tỉnh và phủ Thừa Thiên diễn ra dưới triều …|nhà Nguyễn (vua Minh Mạng)|Bài 11.
11|5|kn|Biển Đông là biển nối liền hai đại dương …|Thái Bình Dương và Ấn Độ Dương|Bài 12.
11|5|kn|Văn kiện pháp lí quốc tế về biển được Liên hợp quốc thông qua năm 1982 là …|Công ước của Liên hợp quốc về Luật Biển (UNCLOS)|Bài 13.`,

gdktpl: String.raw`10|0|kn|Hoạt động con người sử dụng công cụ lao động tác động vào tự nhiên để tạo ra sản phẩm đáp ứng nhu cầu|hoạt động sản xuất|Bài 1.
10|1|kn|Nơi người mua và người bán tương tác với nhau để trao đổi hàng hoá, dịch vụ|thị trường|Bài 3.
10|2|kn|Toàn bộ các khoản thu, chi của Nhà nước được dự toán và thực hiện trong một khoảng thời gian nhất định|ngân sách nhà nước|Bài 5.
10|2|kn|Khoản nộp bắt buộc mà cá nhân, tổ chức phải nộp cho Nhà nước theo quy định của pháp luật|thuế|Bài 6.
10|3|kn|Quan hệ vay mượn tài sản dựa trên sự tin tưởng, có hoàn trả cả gốc và lãi sau một thời gian nhất định|tín dụng|Bài 8.
10|4|kn|Hệ thống quy tắc xử sự chung do Nhà nước ban hành và bảo đảm thực hiện|pháp luật|Bài 11.
10|5|kn|Luật cơ bản của Nhà nước, có hiệu lực pháp lí cao nhất|Hiến pháp|Bài 14.
11|0|kn|Sự ganh đua giữa các chủ thể kinh tế nhằm giành điều kiện thuận lợi trong sản xuất, kinh doanh|cạnh tranh|Bài 1.
11|1|kn|Sự tăng mức giá chung của hàng hoá, dịch vụ một cách liên tục trong một thời gian nhất định|lạm phát|Bài 3.
11|1|kn|Tình trạng người lao động muốn làm việc nhưng chưa tìm được việc làm|thất nghiệp|Bài 4.
11|3|kn|Những nguyên tắc, chuẩn mực điều chỉnh hành vi của chủ thể kinh doanh phù hợp lợi ích của xã hội|đạo đức kinh doanh|Bài 7.
12|0|kn|Sự gia tăng quy mô sản lượng của nền kinh tế trong một thời gian nhất định|tăng trưởng kinh tế|Bài 1.
12|2|kn|Hệ thống chính sách can thiệp của Nhà nước nhằm bảo đảm mức tối thiểu về thu nhập và đời sống cho người dân|an sinh xã hội|Bài 4.
12|1|kn|Quá trình một quốc gia gắn kết nền kinh tế của mình với nền kinh tế các nước trên thế giới|hội nhập kinh tế quốc tế|Bài 2.
10|4|th|Hình thức thực hiện pháp luật trong đó cá nhân, tổ chức không làm những điều pháp luật cấm|tuân thủ pháp luật|Bài 13.
10|4|th|Hình thức thực hiện pháp luật trong đó cá nhân, tổ chức làm những gì pháp luật bắt buộc phải làm|thi hành pháp luật|Bài 13.
10|4|th|Hình thức thực hiện pháp luật trong đó cá nhân, tổ chức làm những gì pháp luật cho phép|sử dụng pháp luật|Bài 13.
10|4|th|Hình thức thực hiện pháp luật trong đó cơ quan, người có thẩm quyền căn cứ pháp luật ra quyết định|áp dụng pháp luật|Bài 13.
12|2|bh|Loại bảo hiểm bù đắp một phần thu nhập cho người lao động khi bị mất việc làm|bảo hiểm thất nghiệp|Bài 3.
12|2|bh|Loại bảo hiểm chi trả một phần chi phí khám, chữa bệnh|bảo hiểm y tế|Bài 3.
12|2|bh|Loại bảo hiểm bù đắp thu nhập khi ốm đau, thai sản, tai nạn lao động, hưu trí, tử tuất|bảo hiểm xã hội|Bài 3.
12|2|bh|Loại bảo hiểm bắt buộc đối với chủ xe cơ giới về trách nhiệm đối với người thứ ba|bảo hiểm trách nhiệm dân sự của chủ xe cơ giới|Bài 3.
11|5|so|Độ tuổi tối thiểu để công dân có quyền bầu cử (tuổi)|18|Bài 12.
11|5|so|Độ tuổi tối thiểu để công dân có quyền ứng cử vào Quốc hội, Hội đồng nhân dân (tuổi)|21|Bài 12.
12|4|so|Theo Luật Hôn nhân và gia đình năm 2014, nam từ đủ bao nhiêu tuổi trở lên được kết hôn?|20|Bài 11.
12|4|so|Theo Luật Hôn nhân và gia đình năm 2014, nữ từ đủ bao nhiêu tuổi trở lên được kết hôn?|18|Bài 11.
10|5|so|Hiến pháp hiện hành của nước Cộng hoà xã hội chủ nghĩa Việt Nam (đã được sửa đổi, bổ sung năm 2025) được Quốc hội thông qua lần đầu vào năm nào?|2013|Bài 14.
12|5|so|Theo Công ước của Liên hợp quốc về Luật Biển năm 1982, chiều rộng lãnh hải tính từ đường cơ sở là bao nhiêu hải lí?|12|Bài 16.
12|5|so|Theo Công ước của Liên hợp quốc về Luật Biển năm 1982, chiều rộng vùng đặc quyền kinh tế tính từ đường cơ sở là bao nhiêu hải lí?|200|Bài 16.`,

tin: String.raw`10|0|kn|Đơn vị nhỏ nhất dùng để biểu diễn thông tin trong máy tính|bit|Bài 4.
10|1|kn|Mạng kết nối các máy tính trong phạm vi nhỏ như phòng học, toà nhà|mạng cục bộ (LAN)|Bài 8.
10|1|kn|Mạng máy tính toàn cầu kết nối hàng tỉ thiết bị|Internet|Bài 8.
10|1|kn|Phần mềm độc hại có khả năng tự nhân bản và lây lan sang các tệp tin khác|virus máy tính|Bài 9.
10|1|kn|Hình thức lừa đảo bằng cách giả mạo website, email để đánh cắp thông tin cá nhân|lừa đảo trực tuyến (phishing)|Bài 9.
10|4|py|Câu lệnh rẽ nhánh trong Python là …|if|Bài 19.
10|4|py|Câu lệnh lặp với số lần biết trước trong Python thường dùng là …|for|Bài 20.
10|4|py|Câu lệnh lặp với số lần chưa biết trước trong Python là …|while|Bài 21.
10|4|py|Hàm nhập dữ liệu từ bàn phím trong Python là …|input()|Bài 18.
10|4|py|Hàm đưa dữ liệu ra màn hình trong Python là …|print()|Bài 18.
10|4|py|Hàm trả về độ dài của xâu kí tự hoặc danh sách trong Python là …|len()|Bài 23.
10|4|py|Từ khoá dùng để định nghĩa hàm trong Python là …|def|Bài 26.
10|4|py|Hàm chuyển một xâu số thành số nguyên trong Python là …|int()|Bài 18.
11|0|kn|Phần mềm quản lí tài nguyên máy tính và cung cấp môi trường cho các phần mềm khác hoạt động|hệ điều hành|Bài 1.
11|1|kn|Ngôn ngữ truy vấn có cấu trúc dùng với hệ quản trị cơ sở dữ liệu quan hệ|SQL|Bài 14.
11|1|kn|Một hay một nhóm trường xác định duy nhất mỗi bản ghi trong bảng|khoá chính|Bài 13.
11|2|kn|Thuật toán tìm kiếm trên dãy đã sắp xếp bằng cách liên tục chia đôi phạm vi tìm kiếm|tìm kiếm nhị phân|Bài 21.
11|2|kn|Thuật toán sắp xếp bằng cách liên tục đổi chỗ các cặp phần tử kề nhau đứng sai thứ tự|sắp xếp nổi bọt|Bài 22.
12|0|kn|Khả năng của máy tính thực hiện các công việc đòi hỏi trí tuệ con người như học, suy luận, nhận dạng|trí tuệ nhân tạo (AI)|Bài 1.
12|1|tb|Thiết bị chuyển tiếp dữ liệu giữa các mạng khác nhau và định tuyến gói tin là …|router (bộ định tuyến)|Bài 3.
12|1|tb|Thiết bị kết nối các máy tính trong một mạng LAN và chuyển dữ liệu đến đúng máy nhận là …|switch (bộ chuyển mạch)|Bài 3.
12|1|tb|Thiết bị phát sóng giúp các thiết bị kết nối không dây vào mạng là …|điểm truy cập không dây (Access Point)|Bài 3.
12|1|tb|Thiết bị chuyển đổi tín hiệu để kết nối mạng gia đình với nhà cung cấp dịch vụ Internet là …|modem|Bài 3.
12|1|kn|Bộ giao thức truyền thông cơ bản của Internet|TCP/IP|Bài 4.
12|3|kn|Ngôn ngữ đánh dấu siêu văn bản dùng để tạo cấu trúc trang web|HTML|Bài 7.
12|3|kn|Ngôn ngữ định kiểu dùng để trình bày, định dạng trang web|CSS|Bài 13.
12|3|html|Thẻ HTML dùng để tạo liên kết là …|&lt;a&gt;|Bài 10.
12|3|html|Thẻ HTML dùng để chèn ảnh là …|&lt;img&gt;|Bài 11.
12|3|html|Thẻ HTML dùng để tạo đoạn văn là …|&lt;p&gt;|Bài 8.
12|3|html|Thẻ HTML dùng để tạo bảng là …|&lt;table&gt;|Bài 9.
12|3|html|Thẻ HTML dùng để tạo tiêu đề cấp 1 là …|&lt;h1&gt;|Bài 8.
12|3|html|Thẻ HTML dùng để tạo danh sách có thứ tự là …|&lt;ol&gt;|Bài 9.
10|0|so|1 byte bằng bao nhiêu bit?|8|Bài 4.
10|0|so|1 KB bằng bao nhiêu byte?|1024|Bài 4.`,

cn: String.raw`10|0|kn|Giải pháp, quy trình, bí quyết kĩ thuật có hoặc không kèm công cụ để biến đổi nguồn lực thành sản phẩm|công nghệ|Bài 1.
10|0|kn|Hệ thống tri thức về bản chất, quy luật của tự nhiên, xã hội và tư duy|khoa học|Bài 1.
10|0|kn|Việc ứng dụng các nguyên lí khoa học vào thiết kế, chế tạo, vận hành máy móc, thiết bị|kĩ thuật|Bài 1.
10|0|kn|Công nghệ tạo sản phẩm bằng cách đắp từng lớp vật liệu chồng lên nhau|công nghệ in 3D|Bài 4.
10|1|vkt|Nét vẽ dùng để vẽ đường bao thấy, cạnh thấy là …|nét liền đậm|Bài 11.
10|1|vkt|Nét vẽ dùng để vẽ đường bao khuất, cạnh khuất là …|nét đứt mảnh|Bài 11.
10|1|vkt|Nét vẽ dùng để vẽ đường tâm, đường trục đối xứng là …|nét gạch chấm mảnh|Bài 11.
10|1|vkt|Nét vẽ dùng để vẽ đường kích thước, đường gióng là …|nét liền mảnh|Bài 11.
10|1|hc|Hình chiếu có hướng chiếu từ trước tới là …|hình chiếu đứng|Bài 12.
10|1|hc|Hình chiếu có hướng chiếu từ trên xuống là …|hình chiếu bằng|Bài 12.
10|1|hc|Hình chiếu có hướng chiếu từ trái sang là …|hình chiếu cạnh|Bài 12.
10|1|hc|Hình biểu diễn ba chiều của vật được xây dựng bằng phép chiếu song song là …|hình chiếu trục đo|Bài 14.
11|2|dc|Kì của động cơ 4 kì mà khí cháy giãn nở đẩy piston đi xuống, sinh công là …|kì nổ (cháy – giãn nở)|Bài 12.
11|2|dc|Kì của động cơ 4 kì hút hỗn hợp hoặc không khí vào xi lanh là …|kì nạp|Bài 12.
11|2|dc|Kì của động cơ 4 kì piston đi lên nén hỗn hợp trong xi lanh là …|kì nén|Bài 12.
11|2|dc|Kì của động cơ 4 kì đẩy khí cháy ra ngoài là …|kì thải|Bài 12.
11|2|kn|Cơ cấu biến chuyển động tịnh tiến của piston thành chuyển động quay của trục khuỷu|cơ cấu trục khuỷu – thanh truyền|Bài 13.
12|0|kn|Thiết bị tự động ngắt mạch điện khi xảy ra quá tải hoặc ngắn mạch|aptomat (cầu dao tự động)|Bài 7.
12|1|lk|Linh kiện chỉ cho dòng điện đi qua theo một chiều là …|diode|Bài 12.
12|1|lk|Linh kiện dùng để hạn chế, điều chỉnh dòng điện trong mạch là …|điện trở|Bài 12.
12|1|lk|Linh kiện có khả năng tích và phóng điện, ngăn dòng điện một chiều là …|tụ điện|Bài 12.
12|1|lk|Linh kiện có khả năng khuếch đại tín hiệu, đóng cắt dòng điện là …|transistor|Bài 12.
12|1|lk|Diode có khả năng phát ra ánh sáng khi có dòng điện thuận đi qua là …|LED|Bài 12.
12|0|so|Tần số dòng điện xoay chiều của lưới điện Việt Nam (Hz)|50|Bài 3.
12|0|so|Điện áp định mức của mạng điện sinh hoạt gia đình ở Việt Nam (V)|220|Bài 7.
11|2|so|Số kì trong một chu trình làm việc của động cơ 4 kì|4|Bài 12.`,

van: String.raw`10|0|tg|Tác giả của “Bình Ngô đại cáo” là …|Nguyễn Trãi|Bài 6.
11|0|tg|Tác giả của “Truyện Kiều” là …|Nguyễn Du|Bài 6.
12|0|tg|Tác giả của “Tuyên ngôn Độc lập” (1945) là …|Hồ Chí Minh|Bài 6.
11|0|tg|Tác giả của truyện ngắn “Chí Phèo” là …|Nam Cao
12|0|tg|Tác giả của truyện ngắn “Vợ nhặt” là …|Kim Lân
12|0|tg|Tác giả của truyện ngắn “Vợ chồng A Phủ” là …|Tô Hoài
11|0|tg|Tác giả của tiểu thuyết “Số đỏ” là …|Vũ Trọng Phụng
12|0|tg|Tác giả của bài thơ “Tây Tiến” là …|Quang Dũng
12|0|tg|Tác giả của bài thơ “Việt Bắc” là …|Tố Hữu
12|0|tg|Tác giả của bài thơ “Sóng” là …|Xuân Quỳnh
11|0|tg|Tác giả của bài thơ “Tràng giang” là …|Huy Cận
11|0|tg|Tác giả của bài thơ “Đây thôn Vĩ Dạ” là …|Hàn Mặc Tử
11|0|tg|Tác giả của bài thơ “Vội vàng” là …|Xuân Diệu
11|0|tg|Tác giả của truyện ngắn “Hai đứa trẻ” là …|Thạch Lam
11|0|tg|Tác giả của truyện ngắn “Chữ người tử tù” là …|Nguyễn Tuân
10|0|tg|Tác giả của bài thơ “Nhàn” là …|Nguyễn Bỉnh Khiêm
11|0|tg|Tác giả của vở bi kịch “Hamlet” là …|Shakespeare (Sếch-xpia)|Bài 5.
12|0|tg|Tác giả của tiểu thuyết “Những người khốn khổ” là …|Victor Hugo (Vích-to Huy-gô)|Bài 1.
10|0|tl|Thể loại tự sự dân gian có quy mô lớn, kể về người anh hùng đại diện cho cộng đồng là …|sử thi|Bài 4.
10|0|tl|Thể thơ mỗi bài có 4 câu, mỗi câu 7 chữ là …|thất ngôn tứ tuyệt|Bài 2.
10|0|tl|Thể thơ có các cặp câu 6 chữ và 8 chữ xen kẽ nhau là …|lục bát|Bài 2.
11|0|tl|Thể loại kịch thể hiện xung đột gay gắt không thể hoá giải, nhân vật thường chịu kết cục đau thương là …|bi kịch|Bài 5.
12|0|tl|Thể loại kịch dùng tiếng cười để phê phán cái xấu, cái lố bịch là …|hài kịch|Bài 5.
10|0|tl|Loại văn bản trình bày ý kiến, dùng lí lẽ và bằng chứng để thuyết phục người đọc là …|văn bản nghị luận|Bài 3.
10|0|tl|Loại văn bản cung cấp thông tin khách quan, chính xác về sự vật, hiện tượng là …|văn bản thông tin|Bài 8.
11|0|tl|Thể loại văn xuôi ghi chép người thật, việc thật, có thể kết hợp tưởng tượng là …|kí|Bài 7.
10|0|tl|Thể loại sân khấu dân gian tổng hợp nhiều loại hình như hát, múa, diễn xuất là …|chèo|Bài 5.
10|0|bp|Biện pháp đối chiếu sự vật này với sự vật khác có nét tương đồng (thường dùng từ “như”, “là”) là …|so sánh
10|0|bp|Biện pháp gọi tên sự vật này bằng tên sự vật khác có nét tương đồng là …|ẩn dụ
10|0|bp|Biện pháp gọi tên sự vật này bằng tên sự vật khác có quan hệ gần gũi là …|hoán dụ
10|0|bp|Biện pháp dùng từ ngữ chỉ con người để gọi, tả sự vật, con vật là …|nhân hoá
10|0|bp|Biện pháp lặp lại từ ngữ để nhấn mạnh, tạo nhịp điệu là …|điệp ngữ (điệp từ)
10|0|bp|Biện pháp phóng đại quy mô, mức độ của sự vật để nhấn mạnh là …|nói quá (phóng đại)
10|0|bp|Biện pháp dùng cách diễn đạt tế nhị, uyển chuyển để tránh gây cảm giác đau buồn là …|nói giảm, nói tránh
10|0|bp|Biện pháp sắp xếp nối tiếp nhiều từ, cụm từ cùng loại để diễn tả đầy đủ hơn là …|liệt kê
10|0|pt|Phương thức biểu đạt trình bày sự việc theo trình tự có mở đầu, diễn biến, kết thúc là …|tự sự
10|0|pt|Phương thức biểu đạt dùng ngôn ngữ làm hiện lên đặc điểm của sự vật, con người là …|miêu tả
10|0|pt|Phương thức biểu đạt bày tỏ trực tiếp hoặc gián tiếp tình cảm, cảm xúc là …|biểu cảm
10|0|pt|Phương thức biểu đạt trình bày ý kiến, quan điểm bằng lí lẽ, dẫn chứng là …|nghị luận
10|0|pt|Phương thức biểu đạt cung cấp tri thức về đặc điểm, tính chất, nguyên lí của sự vật là …|thuyết minh
10|1|tt|Thao tác lập luận làm rõ ý nghĩa, bản chất của vấn đề là …|giải thích|Bài 3.
10|1|tt|Thao tác lập luận chia vấn đề thành các bộ phận để xem xét kĩ lưỡng là …|phân tích|Bài 3.
10|1|tt|Thao tác lập luận dùng dẫn chứng xác thực để khẳng định một ý kiến là đúng là …|chứng minh|Bài 3.
10|1|tt|Thao tác lập luận chỉ ra cái sai, cái chưa đúng và đưa ra ý kiến đúng là …|bác bỏ|Bài 3.
10|1|tt|Thao tác lập luận đối chiếu các sự vật để thấy điểm giống và khác nhau là …|so sánh|Bài 3.
10|1|tt|Thao tác lập luận bàn bạc, đánh giá để tìm ra giá trị của vấn đề là …|bình luận|Bài 3.`,

anh: String.raw`10|1|voc|A person who creates something new for the first time: …|inventor|Unit 5.
10|1|voc|The state of being equal in rights, status and opportunities: …|equality|Unit 6.
10|1|voc|Tourism that protects the environment and benefits local people: …|ecotourism|Unit 10.
10|1|voc|A person who gives time to help others without being paid: …|volunteer|Unit 4.
10|1|voc|Daily jobs at home such as cooking and cleaning: …|household chores|Unit 1.
10|1|voc|Learning that takes place online, outside the traditional classroom: …|online learning|Unit 8.
10|1|voc|The natural world, including land, water, air, plants and animals: …|environment|Unit 9.
11|1|voc|The differences in attitudes between young people and older people: …|generation gap|Unit 2.
11|1|voc|The gradual increase in the Earth's temperature: …|global warming|Unit 5.
11|1|voc|Buildings, traditions and objects from the past that are important to a culture: …|heritage|Unit 6.
11|1|voc|Able to take care of yourself without help from others: …|independent|Unit 8.
11|1|voc|All the living things in an area and their relationship with the environment: …|ecosystem|Unit 10.
11|1|voc|The number of years a person is expected to live: …|life expectancy|Unit 1.
12|1|voc|The process by which more people move to live in cities: …|urbanisation|Unit 4.
12|1|voc|A computer system that can perform tasks normally requiring human intelligence: …|artificial intelligence|Unit 6.
12|1|voc|Means of communication that reach large numbers of people, such as TV and newspapers: …|mass media|Unit 7.
12|1|voc|The protection of wild animals and their habitats: …|wildlife conservation|Unit 8.
12|1|voc|The process of continuing to learn throughout your life: …|lifelong learning|Unit 10.
12|1|voc|A way of living that reduces harm to the environment: …|green living|Unit 3.
12|1|voc|In danger of disappearing completely: …|endangered|Unit 8.
12|1|voc|A society with people of many different cultures: …|multicultural society|Unit 2.`
};
