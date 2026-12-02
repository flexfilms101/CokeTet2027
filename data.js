/* Coke Tết 2027 — breakdown theo frame. Nguồn: PPM Deck WIP 30.11.2026.
   Item: [phân loại, tên, ghi chú ngắn, cờ]
   Phân loại quyết định PIC (xem cats). Cờ: k = key, t = cần chốt, d = cần dự phòng, b = lộ logo.
   KHÔNG đổi thứ tự item đã có (id = frame + vị trí). Thêm mới thì thêm vào CUỐI mảng. */
window.BD = {
  pics: {
    P: { name: "Team Props", sub: "Set, đạo cụ, đồ Coke" },
    W: { name: "Phục trang", sub: "Đồ mặc, phụ kiện" },
    F: { name: "Food stylist", sub: "Đồ ăn" },
    X: { name: "Sản xuất", sub: "Màn hình, makeup, casting" }
  },
  cats: {
    set: { pic: "P", name: "Set" }, dc: { pic: "P", name: "Đạo cụ" }, ck: { pic: "P", name: "Đồ Coke" },
    vc: { pic: "W", name: "Vai chính" }, vp: { pic: "W", name: "Vai phụ" }, ex: { pic: "W", name: "Extra" },
    db: { pic: "W", name: "Đồ bày / ném" }, tc: { pic: "W", name: "Tay cận" },
    mon: { pic: "F", name: "Món ăn" },
    mh: { pic: "X", name: "Màn hình" }, mk: { pic: "X", name: "Makeup" }, sx: { pic: "X", name: "Việc khác" }
  },
  stories: {
    couple:  { name: "Vợ chồng", color: "#C8102E", day: "N1 · 16/12" },
    madame:  { name: "Madame", color: "#3C78D8", day: "N1 · 16/12" },
    duy:     { name: "Duy · Hà Nội", color: "#F29100", day: "N3 · 18/12" },
    hoang:   { name: "Hoàng · miền Tây", color: "#674EA7", day: "N2 · 17/12" },
    anh:     { name: "Anh · phòng trọ", color: "#E6149C", day: "N2 · 17/12" },
    grab:    { name: "Tài xế Grab", color: "#38761D", day: "N2 · 17/12" },
    montage: { name: "Montage", color: "#1A1A1A", day: "TBU" }
  },
  chapters: { 1: "CH 01 · Everything on the Table", 2: "CH 02 · The Wake-up Call", 3: "CH 03 · Making Room", 4: "CH 04 · A Place at the Table" },

  alerts: [
    ["Deck chưa có phần Wardrobe", "Phục trang ở đây đọc từ hình storyboard. Cần stylist xác nhận."],
    ["Bối cảnh tài xế Grab", "Storyboard: nhà gia đình. Logistics và set: chỗ nghỉ tài xế. Chọn một."],
    ["Bàn của Hoàng", "Set brief: inox ghép dài. Storyboard: bàn gỗ, bàn tròn. Chọn một."],
    ["Menu Hoàng và menu sinh viên", "Slide “Xóm miền Tây” có món kiểu sinh viên. Chưa có menu bàn sinh viên."],
    ["Logo bên thứ ba", "Túi McDonald’s, Apple, điện thoại review, áo mũ Grab. Cái nào được lộ?"],
    ["3 thiết kế lon Coke", "Lon #1 vợ chồng, #2 ngõ Hà Nội, #3 tài xế. Các bàn còn lại dùng lon nào?"],
    ["Frame 37", "Anh chụp ảnh hay gọi video cho mẹ? Gọi video cần hình mẹ Anh."],
    ["Ảnh cũ Anh và mẹ", "Ghi chú đạo diễn có, board mới không có. Làm hay bỏ?"],
    ["Máy ảnh của Hoàng (frame 41)", "Máy dùng một lần hay máy film?"],
    ["Frame 15–16 đang sửa", "Rơi bìa hồ sơ (mới) hay nhấc lon Coke (cũ)?"],
    ["Frame 1, 46, 49", "Chưa rõ chụp mới hay dùng ảnh có sẵn."],
    ["Bàn con mèo", "Chưa có location."],
    ["Khăn Coke", "Frame 30 khăn logo trơn, ảnh 46.1 khăn hoạ tiết chim én. Mẫu nào là chính thức?"]
  ],

  sets: [
    { id: "couple", story: "couple", name: "Căn hộ vợ chồng", frames: "2.3 · 3.5 · 13–19 · 22 · 32–33 · 47",
      brief: "Bàn ăn và quầy bếp cùng trục nhìn. Wide lặp lại trước và sau bữa ăn.",
      it: [
        ["set", "Bàn ăn gỗ mặt kính, 4–6 ghế", "", "k"],
        ["set", "Quầy bếp thẳng trục với bàn", "Ngồi ghế chồng thấy vợ ở quầy", "k"],
        ["set", "Dress bếp", "Tủ, hút mùi, lò vi sóng, ấm, lọ gia vị", ""],
        ["set", "Dress phòng khách", "Sofa, gối, kệ sách, tranh, rèm", ""],
        ["set", "Đánh dấu vị trí bàn, ghế, máy", "Wide 14 → 17 → 33, top-down 13 → 22", "k"],
        ["set", "Bàn trạng thái 1: bừa giấy tờ", "", ""],
        ["set", "Bàn trạng thái 2: mâm cơm Tết", "Đĩa vợ đúng chỗ laptop cũ", "k"],
        ["mon", "Thịt kho trứng, canh khổ qua, chả giò, dưa giá, củ kiệu, cơm, dưa hấu", "Hình có vẽ gà, hỏi lại", "t"],
        ["dc", "Chén dĩa viền nâu", "", ""],
        ["ck", "Lon Coke #1", "", "k"],
        ["sx", "Mèo và người giữ mèo", "", "t"]
      ] },
    { id: "madame", story: "madame", name: "Căn hộ Madame", frames: "3.2 · 9–10 · 27 · 38–39 · 43",
      brief: "Sáng, hiện đại. Có tủ phụ phía sau để dời hoa. Đủ ngang cho máy trượt mẹ sang con.",
      it: [
        ["set", "Bàn ăn mặt đá sáng", "Thấy vân đá khi quay từ trên", "k"],
        ["set", "4 ghế bọc nệm", "", ""],
        ["set", "Tủ phụ sau bàn", "Đặt bình hoa khi ăn", "k"],
        ["set", "Sau Madame: tủ kính, tranh, rèm", "", ""],
        ["set", "Sau con gái: cửa sổ vòm, tranh", "", ""],
        ["mon", "Gỏi tôm thịt, chả giò, thịt kho trứng, bánh tét, canh khổ qua, mứt 3 màu", "Bày tỉ mỉ", ""],
        ["dc", "Chén dĩa trắng chỉ vàng", "", ""],
        ["dc", "Hoa tươi", "Lan, cúc, cẩm chướng, lily, tuyết mai", "d"]
      ] },
    { id: "duyhome", story: "duy", name: "Nhà Duy (miền Bắc)", frames: "3.1 · 4 · 12 · 25",
      brief: "Nhà trong ngõ, nếp sinh hoạt Bắc. Có khoảng lùi máy và lối chuyển bàn ra ngõ.",
      it: [
        ["set", "Bàn gỗ sẫm mặt kính, 6 ghế", "", "k"],
        ["set", "Góc livestream", "Sau lưng thấy lối sang bếp", ""],
        ["set", "Bếp phía sau", "", ""],
        ["set", "Chi tiết nhà Bắc", "Tủ chè, lịch, cành đào, quất", "t"],
        ["set", "Dọn đường lùi máy frame 25", "", ""]
      ] },
    { id: "alley", story: "duy", name: "Ngõ Hà Nội", frames: "34–36 · 45",
      brief: "Ngõ đủ rộng đặt bàn và ghế đẩu đỏ, vẫn thấy hàng xóm qua lại.",
      it: [
        ["set", "Bàn nhà Duy giữa ngõ", "Bàn gỗ hay bàn tròn?", "t"],
        ["set", "3–4 bàn hàng xóm", "", ""],
        ["set", "25–30 ghế đẩu, ghế gỗ", "", ""],
        ["set", "Dây cờ, đèn lồng, quất, đào", "", ""],
        ["set", "Dress mặt tiền các nhà", "Che biển hiệu miền Nam", ""],
        ["ck", "Khăn đỏ bàn nhà Duy", "Có dùng khăn Coke không?", "t"],
        ["mon", "Bánh chưng, xôi gấc, gà lá chanh, nem rán, canh măng, giò lụa, giò thủ, bóng xào, nộm, dưa hành", "", ""],
        ["dc", "Chén dĩa hoạ tiết xanh và trắng", "", ""],
        ["ck", "Lon Coke #2", "", "k"]
      ] },
    { id: "hoang", story: "hoang", name: "Sân nhà Hoàng (miền Tây)", frames: "3.4 · 7 · 11 · 26 · 41 · 44",
      brief: "Sân hoặc hiên, nối cửa nhà. Bàn giữ nguyên vị trí từ cảnh giỏ quà sang bữa ăn.",
      it: [
        ["set", "Bàn inox ghép dài", "Storyboard vẽ bàn khác", "t"],
        ["set", "Ghế kim loại, ghế nhựa, ghế đẩu", "Cho khoảng 12 người", ""],
        ["set", "Hiên, bậc thềm, cửa lá sách", "", ""],
        ["set", "2 lu nước, chậu kiểng, vạn thọ", "", ""],
        ["set", "Chỗ gom giỏ quà cạnh cửa", "", ""],
        ["mon", "Menu bàn Hoàng", "", "t"],
        ["dc", "Chén dĩa mỗi nhà một kiểu", "", ""]
      ] },
    { id: "dorm", story: "anh", name: "Phòng trọ của Anh", frames: "3.3 · 5–6 · 20 · 23–24 · 28",
      brief: "Giường tầng, bàn nhỏ, gương đứng. Bàn khiêng ra hành lang được.",
      it: [
        ["set", "2 giường tầng sắt", "Nệm, gối, chăn", "k"],
        ["set", "Bàn nhỏ giữa hai giường", "Lọt cửa, hai người khiêng được", "k"],
        ["set", "Gương đứng toàn thân", "Thấy giường và bàn trong gương", "k"],
        ["set", "Lịch tường 2027", "Ngày nào?", "t"],
        ["set", "Đồ sinh hoạt sinh viên", "Móc áo, quạt, sách, mỹ phẩm", ""],
        ["set", "Chỗ dán ảnh ở gương", "Nếu giữ beat ảnh mẹ", "t"]
      ] },
    { id: "corridor", story: "anh", name: "Hành lang trọ", frames: "28–31 · 37 · 42",
      brief: "Hành lang chung, nắng tự nhiên. Hai bàn ghép, ghế đủ kiểu.",
      it: [
        ["set", "Bàn hành lang chờ sẵn", "Cùng độ cao bàn trong phòng", "k"],
        ["set", "8–10 ghế đủ loại", "", ""],
        ["set", "Dress cửa các phòng", "Rèm, dép, móc phơi", ""],
        ["ck", "Khăn Coke đỏ", "Phủ hết hai bàn ghép", "k"],
        ["mon", "Menu bàn sinh viên", "", "t"],
        ["dc", "Chén đũa không đồng bộ", "", ""]
      ] },
    { id: "grab", story: "grab", name: "Bàn tài xế Grab", frames: "8 · 21 · 40",
      brief: "Storyboard là nhà gia đình. Set brief là chỗ nghỉ tài xế. Chưa thống nhất.",
      it: [
        ["set", "Chốt bối cảnh", "", "t"],
        ["set", "Bàn gỗ gia đình, 4–5 ghế", "", "k"],
        ["set", "Cửa mở, xe máy ngoài hiên", "", ""],
        ["set", "Quạt tường, lịch, khung ảnh, kệ", "", ""],
        ["mon", "Thịt kho trứng, canh khổ qua, gà chiên mắm, bánh tét, dưa giá, chả giò, xúc xích", "", ""],
        ["dc", "Chén dĩa mai đào", "", ""],
        ["ck", "Lon Coke #3", "", "k"]
      ] }
  ],

  frames: [
    { n: "1", shot: "", ch: 1, st: "montage", title: "Collage ảnh bàn ăn khắp Việt Nam", cam: "Ảnh tĩnh", img: ["f1a", "f1_clear"],
      desc: "Loạt ảnh bàn ăn bừa bộn xếp chồng, rồi một ảnh bàn trống.", vo: "SUPER: Lấy cảm hứng từ bàn ăn khắp Việt Nam.", warn: "Chưa chốt nguồn ảnh.",
      it: [
        ["sx", "Chốt nguồn ảnh collage", "", "t"],
        ["set", "Góc bàn theo ảnh ref", "Bàn tròn khăn ren, tủ chén, tủ lạnh", ""],
        ["dc", "Đồ bừa trên bàn", "Ấm trà, ấm siêu tốc, khăn giấy, túi trái cây, hộp ship", ""],
        ["set", "Ảnh bàn trống", "Chụp tại set vợ chồng", "k"]
      ] },
    { n: "2.3", shot: "", ch: 1, st: "couple", title: "Bàn trống, tay đặt xấp giấy xuống", cam: "Top-down", img: ["f2_3"],
      desc: "Bàn trống hoàn toàn. Một bàn tay đặt một thứ xuống.", vo: "VO: Đặc biệt trong ngày Tết, bàn ăn còn là biểu tượng đoàn viên.", warn: "Chưa rõ bàn của ai.",
      it: [
        ["set", "Bàn trống, 6 ghế", "Lau sạch", "k"],
        ["dc", "Xấp giấy tờ có kẹp", "", "k"],
        ["tc", "Tay áo người đặt giấy", "", "t"]
      ] },
    { n: "3.1", shot: "1.1", ch: 1, st: "duy", title: "Bàn Duy: hộp gadget, dây cáp", cam: "Top-down · 4s", img: ["f3_1"],
      desc: "Hộp gadget và dây cáp tràn bàn. Nhiều tay ra vào.", vo: "",
      it: [
        ["set", "Bàn gỗ sẫm, 6 ghế", "", "k"],
        ["dc", "Hộp điện thoại mở nắp", "Không logo", "kb"],
        ["dc", "10–12 hộp gadget", "", "b"],
        ["dc", "3–4 điện thoại review", "", "kb"],
        ["dc", "Dây cáp, sạc, sạc dự phòng", "", ""],
        ["dc", "Giấy tờ, sổ, bút, ly cà phê", "", ""],
        ["tc", "Tay áo Duy và bố mẹ", "", ""]
      ] },
    { n: "3.2", shot: "2.1", ch: 1, st: "madame", title: "Bàn Madame: cành hoa và bình", cam: "Top-down · 1.5s", img: ["f3_2"],
      desc: "Cành hoa nằm chéo trên mặt đá. Tay dời bình, đặt thêm cành.", vo: "",
      it: [
        ["set", "Mặt bàn marble, 4 ghế", "", "k"],
        ["dc", "Bình gốm tròn", "Dùng lại ở frame 27", "k"],
        ["dc", "15–20 cành hoa, lá rời", "", "d"],
        ["dc", "Cánh hoa, cuống cắt bỏ", "", ""],
        ["dc", "Kéo cắt hoa", "", ""],
        ["tc", "Tay áo Madame và con gái", "", ""],
        ["mk", "Nail hai mẹ con", "", ""]
      ] },
    { n: "3.3", shot: "3.1", ch: 1, st: "anh", title: "Bàn Anh: quần áo chất đống", cam: "Top-down · 1s", img: ["f3_3"],
      desc: "Quần áo kín bàn. Tay lục và thả thêm đồ.", vo: "",
      it: [
        ["set", "Bàn nhỏ giữa hai giường tầng", "", "k"],
        ["db", "25–30 món quần áo", "Áo thun, sơ mi, jean, váy", "k"],
        ["db", "Vài món màu sáng", "Tránh đỏ", ""],
        ["tc", "Tay áo Anh và bạn", "", ""]
      ] },
    { n: "3.4", shot: "4.1", ch: 1, st: "hoang", title: "Bàn Hoàng: giỏ quà kín bàn", cam: "Top-down · 0.7s", img: ["f3_4"],
      desc: "Giỏ quà xếp kín. Tay xê dịch để nhét thêm giỏ.", vo: "",
      it: [
        ["set", "Mặt bàn inox", "", "kt"],
        ["dc", "10–12 giỏ quà bọc kính, thắt nơ", "", "kd"],
        ["dc", "Giấy kính, ruy băng, kéo", "", ""],
        ["dc", "Che nhãn hàng trong giỏ", "", "b"],
        ["tc", "Tay áo Hoàng", "", ""]
      ] },
    { n: "3.5", shot: "", ch: 1, st: "couple", title: "Bàn vợ chồng: giấy tờ, mèo nhảy lên. Tựa phim", cam: "Top-down · 0.7s", img: ["f3_5"],
      desc: "Giấy tờ lẫn đồ gia dụng. Mèo nhảy lên bàn.", vo: "TITLE: Vào Bàn Ăn Tết", warn: "Location bàn mèo chưa chốt.",
      it: [
        ["dc", "40–50 tờ giấy in sẵn", "", "k"],
        ["dc", "Bìa hồ sơ, sổ tay", "", ""],
        ["dc", "Bút, giấy nhớ, ly nước", "", ""],
        ["dc", "Đồ gia dụng lẫn vào", "Khăn giấy, lọ gia vị, điều khiển", ""],
        ["sx", "Mèo và người giữ mèo", "", "k"],
        ["set", "Dán giấy cho mèo không trượt", "", ""]
      ] },
    { n: "4", shot: "1.2", ch: 1, st: "duy", title: "Duy livestream, cả nhà qua lại", cam: "Medium wide · 2s", img: ["f4"],
      desc: "Duy vừa nói vừa lấy gadget. Người nhà đi ngang, với tay lấy đồ.", vo: "",
      it: [
        ["dc", "Điện thoại quay trên tripod mini", "", "k"],
        ["mh", "Giao diện livestream", "", "t"],
        ["dc", "Hộp carton lớn đang mở", "", "k"],
        ["dc", "4–5 điện thoại review", "", "b"],
        ["dc", "Chồng hộp gadget, bút, cáp", "", ""],
        ["dc", "Hộp bánh mứt người nhà lấy", "", ""],
        ["dc", "Khay mẹ bưng", "", ""],
        ["set", "Kệ, cây cảnh, lối sang bếp", "", ""],
        ["vc", "Duy: áo thun trơn", "Không logo", "k"],
        ["vp", "Mẹ Duy: đồ mặc nhà kiểu Bắc", "", ""],
        ["vp", "Bố Duy: áo len, gile", "", ""]
      ] },
    { n: "5 A–B", shot: "3.2", ch: 1, st: "anh", title: "Anh thử đồ trước gương, bạn chê mũ", cam: "Medium wide · qua gương · 1.5s", img: ["f5a", "f5b"],
      desc: "Anh thử đồ Tết. Bạn chê cái mũ. Anh bước sang, lộ bàn đầy quần áo.", vo: "",
      it: [
        ["set", "Gương đứng toàn thân", "", "k"],
        ["set", "Lịch tường 2027", "", "t"],
        ["vc", "Anh: bộ thử 1", "Áo kiểu, chân váy dài", "k"],
        ["vc", "Mũ beret", "2–3 chiếc", "kd"],
        ["vp", "Bạn: áo thun", "", ""],
        ["dc", "Chì kẻ mày bạn cầm", "", ""],
        ["mk", "Anh tết tóc một bên", "", ""]
      ] },
    { n: "6", shot: "3.3", ch: 1, st: "anh", title: "Mũ bị ném vào đống đồ", cam: "Medium close · góc cao · 2.5s", img: ["f6"],
      desc: "Mũ rơi xuống, rồi thêm hai món nữa.", vo: "",
      it: [
        ["db", "Mũ beret", "Bản dự phòng", "kd"],
        ["db", "2 món đồ ném tiếp", "Vải rơi đẹp", "k"],
        ["dc", "Hộp ship đã bóc", "Nhãn giả", "b"],
        ["dc", "2–3 túi gói hàng", "", "b"]
      ] },
    { n: "7", shot: "4.4", ch: 1, st: "hoang", title: "Hoàng chỉnh nơ giỏ quà", cam: "Wide · 5.5s", img: ["f7"],
      desc: "Hoàng chêm giỏ vào bàn đã kín, bước đi rồi quay lại chỉnh nơ.", vo: "VO: Tết đến, bàn giúp ta “ăn” cả thế gian.",
      it: [
        ["set", "Bàn giữa sân, hiên nhà phía sau", "", "kt"],
        ["dc", "Giỏ quà của Hoàng", "Nơ to", "k"],
        ["dc", "Dãy giỏ kín bàn", "Dùng bộ frame 3.4", "d"],
        ["set", "Lu nước, chậu kiểng, vạn thọ", "", ""],
        ["set", "Trong nhà: bàn ghế, bình hoa", "", ""],
        ["vc", "Hoàng: sơ mi dài tay, quần tây", "", "k"]
      ] },
    { n: "8 A–B", shot: "5.1", ch: 1, st: "grab", title: "Mũ bảo hiểm không có chỗ đặt", cam: "Cận mũ → medium wide · 2.5s", img: ["f8a", "f8b"],
      desc: "Mắt dán vào điện thoại, tay tìm chỗ đặt mũ trên bàn chật.", vo: "",
      it: [
        ["dc", "Mũ bảo hiểm", "Logo Grab cần xin phép", "kb"],
        ["dc", "Điện thoại tài xế", "", "k"],
        ["mh", "App nhận cuốc", "", "tb"],
        ["dc", "Đồ kín mặt bàn", "Hũ, lọ, bình nước, ống đũa, túi nilon", "k"],
        ["set", "Cửa mở, xe máy ngoài hiên", "Che biển số", ""],
        ["set", "Quạt tường, kệ", "", ""],
        ["vc", "Tài xế: áo khoác đồng phục, quần dài", "Dự phòng áo gió trơn", "kb"],
        ["vp", "Mẹ, em gái: đồ mặc nhà", "", ""]
      ] },
    { n: "9", shot: "2.2", ch: 1, st: "madame", title: "Hàng kéo từ lớn đến nhỏ", cam: "Cận · top-down · 1.5s", img: ["f9"],
      desc: "Tay Madame cân nhắc rồi chọn cây nhỏ thứ hai.", vo: "",
      it: [
        ["dc", "Bộ 7 cây kéo", "Xếp thẳng, cách đều", "k"],
        ["set", "Mảng marble sạch", "", ""],
        ["dc", "Hoa viền khung", "Lily, cẩm tú cầu, cẩm chướng", ""],
        ["tc", "Tay áo Madame", "", ""],
        ["mk", "Nail Madame", "", "k"]
      ] },
    { n: "10 A–B", shot: "2.3", ch: 1, st: "madame", title: "Madame tỉa hoa, con gái cắt hỏng", cam: "Medium · trượt phải · 3.5s", img: ["f10a", "f10b"],
      desc: "Madame tỉa cẩn thận. Con gái cau có cắt hỏng.", vo: "",
      it: [
        ["dc", "Cành hoa của Madame", "8–10 cành", "kd"],
        ["dc", "Cây kéo nhỏ thứ hai", "", "k"],
        ["dc", "Cẩm chướng của con gái", "10–15 cành", "kd"],
        ["dc", "Kéo của con gái", "", ""],
        ["dc", "Bình hoa đã cắm", "", "k"],
        ["vc", "Madame: áo dài cổ tàu lụa", "Tóc búi, bông tai ngọc trai", "k"],
        ["vp", "Con gái: áo cổ V tay dài", "Dây chuyền mảnh", "k"]
      ] },
    { n: "11", shot: "4.3", ch: 1, st: "hoang", title: "Giỏ quà nhích ra mép rồi rơi", cam: "Medium · ngang mép bàn · 2s", img: ["f11"],
      desc: "Giỏ nhích dần. Giỏ ngoài cùng rơi khỏi khung.", vo: "",
      it: [
        ["dc", "Giỏ rơi", "Đồ bên trong không vỡ, 3 giỏ", "kd"],
        ["dc", "Giỏ thứ hai sát mép", "", "k"],
        ["dc", "Cách đẩy giỏ nhích", "Dây cước hoặc người đẩy", "t"],
        ["dc", "Nệm đỡ ngoài khung", "", ""],
        ["set", "Mép bàn rõ trong khung", "", "kt"]
      ] },
    { n: "12", shot: "", ch: 1, st: "duy", title: "Thêm điện thoại vào khe trống cuối", cam: "Cận · top-down", img: ["f12"],
      desc: "Tay trượt thêm một điện thoại vào khe trống.", vo: "",
      it: [
        ["dc", "Điện thoại cầm tay", "", "kb"],
        ["dc", "Hộp điện thoại mở", "", "k"],
        ["dc", "Sạc dự phòng, cáp, USB", "", ""],
        ["dc", "Tai nghe, đồng hồ, bàn phím, chuột", "", "b"],
        ["dc", "Ly cà phê, sổ, bút", "", ""],
        ["dc", "Chừa khe vừa một điện thoại", "", "k"],
        ["tc", "Tay áo Duy", "", ""]
      ] },
    { n: "13", shot: "7.1 A", ch: 1, st: "couple", title: "Đĩa của vợ bị laptop chiếm chỗ", cam: "Top-down · 2s", img: ["f13"],
      desc: "Vợ sắp đặt đĩa thì laptop chồng trượt vào. Cô rút đĩa về.", vo: "VO: Nhưng lại bớt không gian cho bữa ăn thực thụ.",
      it: [
        ["dc", "Laptop", "Che logo", "kb"],
        ["mon", "Đĩa cơm của vợ", "2 đĩa giống nhau", "kd"],
        ["dc", "Đĩa viền nâu", "", ""],
        ["dc", "Giấy tờ quanh khoảng trống", "Dán nhẹ giữ vị trí", "k"],
        ["dc", "Sổ, bìa hồ sơ, bút, ly", "", ""],
        ["set", "Đánh dấu mốc cho frame 22", "", "k"],
        ["tc", "Tay áo vợ, tay chồng", "", ""]
      ] },
    { n: "14", shot: "7.2 A", ch: 2, st: "couple", title: "Chồng làm việc, vợ ăn một mình ở quầy", cam: "Wide · 4s", img: ["f14"],
      desc: "Từ sau lưng chồng. Vợ đứng ăn ở quầy, với lon Coke.", vo: "VO: Vậy… mình đang ăn Tết, hay Tết đang ăn mình?",
      it: [
        ["dc", "Laptop", "", "kb"],
        ["mh", "Màn hình laptop", "Bảng tính", ""],
        ["dc", "2 chồng bìa hồ sơ, giấy rời", "", "k"],
        ["mon", "Đĩa đồ ăn của vợ, đũa", "", "k"],
        ["ck", "Lon Coke #1 của vợ", "Chưa khui, lạnh", "kd"],
        ["vc", "Chồng: áo thun mặc nhà", "", "k"],
        ["vp", "Vợ: áo kiểu, quần dài", "", "k"]
      ] },
    { n: "15", shot: "bản mới", ch: 2, st: "couple", title: "Khuỷu tay hất rơi bìa hồ sơ", cam: "Medium · 3.5s", img: ["f15"],
      desc: "Chồng với tay, bìa hồ sơ rơi xuống sàn và bung giấy.", vo: "", warn: "Bản cũ: chồng nhấc lon Coke. Chuẩn bị cả hai.",
      it: [
        ["dc", "Chồng 5–6 bìa hồ sơ ở mép bàn", "", "k"],
        ["dc", "Bìa rơi, dễ bung", "4–5 bản", "kd"],
        ["dc", "Giấy trong bìa", "", "d"],
        ["ck", "Lon Coke của chồng", "Nếu quay hướng cũ", "t"]
      ] },
    { n: "16 A–B", shot: "đang sửa", ch: 2, st: "couple", title: "Quỳ nhặt giấy, nghe tiếng Coke, ngước lên", cam: "Sát sàn · 2s", img: ["f16a", "f16b"],
      desc: "Chồng quỳ nhặt giấy. Nghe vợ bật lon, anh ngẩng lên.", vo: "",
      it: [
        ["dc", "8–10 tờ giấy trên sàn", "Chụp ảnh để đặt lại", "k"],
        ["dc", "Bìa hồ sơ bung", "", ""],
        ["set", "Sàn và gầm bàn sạch", "", "k"],
        ["vc", "Chồng: quần dài co giãn", "Chân trần hay dép?", "t"]
      ] },
    { n: "17", shot: "7.2 B", ch: 2, st: "couple", title: "Chồng đứng dậy nhìn vợ", cam: "Wide · 5s", img: ["f17"],
      desc: "Anh đứng lên, mắt vẫn nhìn vợ. Cô mỉm cười.", vo: "",
      it: [
        ["set", "Khung cửa tiền cảnh", "Chốt góc máy", "t"],
        ["dc", "Laptop", "Che logo Apple", "b"],
        ["dc", "Giấy tờ, ly nước", "", ""],
        ["ck", "Lon Coke đã khui", "", ""],
        ["mon", "Đĩa đồ ăn của vợ", "", ""]
      ] },
    { n: "18", shot: "", ch: 3, st: "couple", title: "Hai vợ chồng xách đồ Tết vào bếp", cam: "Medium · cầm tay · 5s", img: ["f18"],
      desc: "Hai người vào bếp, bắt đầu chuẩn bị Tết.", vo: "VO: Hay mình đổi ưu tiên một chút?",
      it: [
        ["dc", "Túi giấy đi chợ", "Bánh mì, rau lòi ra", "k"],
        ["dc", "Túi giấy quai xách", "Không logo", "b"],
        ["ck", "Túi đỏ đựng khăn Coke", "Túi trơn hay bao bì Coke?", "kt"],
        ["dc", "Túi nilon", "", ""],
        ["mon", "Rau, trái cây, bánh mì thật", "", ""],
        ["vp", "Vợ: áo tay lỡ", "Khác bộ frame 14?", "t"],
        ["vc", "Chồng: áo thun", "", ""]
      ] },
    { n: "19", shot: "", ch: 3, st: "couple", title: "Tay vợ rút khăn Coke", cam: "Cận · 5s", img: ["f19"],
      desc: "Chỉ một góc đỏ lọt khung.", vo: "",
      it: [
        ["ck", "Khăn Coke đỏ", "Gấp sẵn, ủi phẳng", "kd"],
        ["dc", "Túi giấy xám quai dây", "", "k"],
        ["mk", "Nail vợ", "", ""],
        ["tc", "Tay áo vợ", "", ""]
      ] },
    { n: "20", shot: "3.4", ch: 3, st: "anh", title: "Bạn xách đồ ăn về, gọi Anh", cam: "Medium close · qua gương · 1.5s", img: ["f20"],
      desc: "Trong gương, Anh thấy bạn xách túi đồ ăn. Cô tươi lên, đi theo.", vo: "",
      it: [
        ["dc", "Túi đồ ăn nhanh", "McDonald’s cần xin phép", "kb"],
        ["vp", "Bạn: áo khoác mỏng, jean, túi chéo", "", "k"],
        ["vc", "Anh: bộ thử 2", "Điệu hơn bộ 1", "k"],
        ["dc", "Ảnh cũ Anh và mẹ dán gương", "Phải chụp trước", "t"]
      ] },
    { n: "21", shot: "5.3", ch: 3, st: "grab", title: "Em gái đổi điện thoại lấy chả giò", cam: "Medium wide · 1.5s", img: ["f21"],
      desc: "Em gái rút điện thoại, nhét chả giò vào tay anh. Mẹ cười.", vo: "",
      it: [
        ["dc", "Điện thoại tài xế", "", "k"],
        ["mon", "Chả giò", "20–30 cuốn", "kd"],
        ["mon", "Tô canh nóng bốc khói", "", "k"],
        ["dc", "Mũ bảo hiểm trên bàn", "", "k"],
        ["dc", "Ghế em gái kéo vào", "", ""],
        ["dc", "Quạt bàn, túi xách, chai lọ", "", ""],
        ["vc", "Tài xế: áo khoác sọc tay", "", "kb"],
        ["vp", "Em gái: áo thun, quần short", "", "k"],
        ["vp", "Mẹ: áo cổ tròn cài nút", "", "k"]
      ] },
    { n: "22", shot: "7.1 B", ch: 3, st: "couple", title: "Chồng dời laptop, đặt đĩa vợ vào", cam: "Top-down · 0.8s", img: ["f22"],
      desc: "Cùng góc frame 13. Laptop đi, đĩa vào.", vo: "",
      it: [
        ["set", "Bố cục giấy tờ y hệt frame 13", "", "k"],
        ["dc", "Laptop", "", ""],
        ["mon", "Đĩa cơm của vợ", "", "kd"],
        ["tc", "Tay áo chồng", "Hình vẽ tay dài, khác frame 13", "t"]
      ] },
    { n: "23", shot: "3.7", ch: 3, st: "anh", title: "Anh ôm đống đồ lên, lộ áo dài", cam: "Top-down · 0.8s", img: ["f23"],
      desc: "Bàn trống ra. Áo dài nằm phẳng trên bàn.", vo: "",
      it: [
        ["vc", "Áo dài thêu cổ của Anh", "May 2–3 chiếc", "kd"],
        ["db", "Đống đồ Anh ôm đi", "", ""],
        ["set", "Mặt bàn trống, sạch", "", "k"],
        ["vc", "Anh đang mặc gì?", "Đã thay áo dài chưa", "t"]
      ] },
    { n: "24", shot: "3.8", ch: 3, st: "anh", title: "Anh ném đồ cho bạn, cùng dọn", cam: "Wide · 1.5s", img: ["f24"],
      desc: "Cả phòng. Hai đứa vừa dọn vừa cười.", vo: "",
      it: [
        ["set", "Cả phòng trọ trong khung", "", "k"],
        ["vc", "Áo dài trên tay Anh", "", "k"],
        ["db", "Món đồ bay", "Vải nhẹ", "d"],
        ["dc", "Giỏ đựng đồ dưới sàn", "", ""],
        ["vp", "Bạn: áo thun, quần short", "Khác bộ frame 20?", "t"]
      ] },
    { n: "25 A–B", shot: "1.4", ch: 3, st: "duy", title: "Bố lọt vào livestream, Duy gập laptop", cam: "Cận màn hình → kéo lùi · 1.5s", img: ["f25a", "f25b"],
      desc: "Bố đi vào khung live. Duy cười, gập máy, vào giúp mẹ.", vo: "",
      it: [
        ["dc", "Laptop của Duy", "Che logo Apple", "kb"],
        ["mh", "Hình livestream trên laptop", "", "kt"],
        ["dc", "Khay bố bưng", "Bánh chưng hoặc mứt", "k"],
        ["mon", "Nồi mẹ đang nấu", "Có hơi nóng", ""],
        ["dc", "Đĩa Duy bưng", "", ""],
        ["vp", "Bố Duy: áo khoác, áo len", "", "k"],
        ["vp", "Mẹ Duy: áo dài tay", "", ""]
      ] },
    { n: "26", shot: "4.6", ch: 3, st: "hoang", title: "Hoàng trao giỏ cho bà hàng xóm", cam: "Medium · 1.5s", img: ["f26"],
      desc: "Bà vừa về quê, túi còn trên vai. Bàn lộ khoảng trống.", vo: "",
      it: [
        ["dc", "Giỏ quà trao tay", "", "k"],
        ["dc", "2–3 giỏ còn lại", "", ""],
        ["vp", "Bà hàng xóm: áo bà ba", "", "k"],
        ["vp", "Túi du lịch của bà", "Nhồi cho có dáng", "k"]
      ] },
    { n: "27 A–B", shot: "2.4", ch: 3, st: "madame", title: "Hai mẹ con nhấc bình hoa", cam: "Medium · trượt ngang · 1s", img: ["f27a", "f27b"],
      desc: "Con gái chỉnh một cành, Madame bật cười. Bàn đá trống.", vo: "",
      it: [
        ["dc", "Bình hoa cắm xong", "Cắm chắc", "k"],
        ["dc", "Một cành chìa ra", "", "k"],
        ["set", "Mặt marble trống", "Lau sạch", "k"],
        ["set", "Tủ phụ đặt bình", "", ""]
      ] },
    { n: "28", shot: "8.1", ch: 3, st: "anh", title: "Khiêng bàn ra cửa", cam: "Wide · qua cửa · 2s", img: ["f28"],
      desc: "Hai đứa kéo bàn ra ghép với bàn hành lang.", vo: "",
      it: [
        ["set", "Bàn nhỏ", "Tập trước đường khiêng", "k"],
        ["set", "Bàn hành lang", "", "k"],
        ["vc", "Anh: áo dài thêu cổ", "Mặc đến hết phim", "k"],
        ["vp", "Bạn: áo thun, quần dài", "", ""]
      ] },
    { n: "29", shot: "8.2", ch: 3, st: "anh", title: "Anh nhận chồng chén", cam: "Cận · 1s", img: ["f29"],
      desc: "Chén vào tay Anh. Bạn lách qua với bó đũa.", vo: "",
      it: [
        ["dc", "6–8 cái chén", "", "k"],
        ["dc", "Bó đũa", "", "k"],
        ["ex", "2 bạn sinh viên: áo thun", "", ""]
      ] },
    { n: "30 A–B", shot: "8.3", ch: 3, st: "anh", title: "Tung khăn Coke phủ hai bàn", cam: "Medium · 1.5s", img: ["f30a", "f30b"],
      desc: "Khăn đỏ phủ kín đường nối. Một cái chén chặn góc.", vo: "",
      it: [
        ["ck", "Khăn Coke đỏ", "3 tấm, ủi phẳng, đo theo hai bàn", "kd"],
        ["set", "Hai bàn ghép", "", "k"],
        ["dc", "Chén chặn góc khăn", "", "k"],
        ["sx", "Tập tung khăn với diễn viên", "", ""]
      ] },
    { n: "31", shot: "8.4", ch: 3, st: "anh", title: "Tay Anh kéo góc khăn", cam: "Top-down · 0.5s", img: ["f31"],
      desc: "Kéo khăn khít góc bàn.", vo: "",
      it: [
        ["ck", "Góc khăn Coke", "Thấy một phần logo", "k"],
        ["tc", "Tay áo dài của Anh", "", "k"],
        ["mk", "Nail Anh", "", ""]
      ] },
    { n: "32", shot: "7.6", ch: 4, st: "couple", title: "Vợ kể chuyện, chồng nghe. Chạm lon", cam: "Medium two-shot · 3.5s", img: ["f32"],
      desc: "Hai lon Coke chạm nhau.", vo: "",
      it: [
        ["ck", "2 lon Coke #1", "Lạnh, không móp", "kd"],
        ["mon", "Mâm cơm hai người", "", "k"],
        ["mon", "Đĩa gà", "Hình có, menu không", "t"],
        ["dc", "Chén, đũa, đĩa viền nâu", "", ""],
        ["vc", "Chồng: áo cổ tim hoặc polo", "Đã thay đồ", "k"],
        ["vp", "Vợ: áo tay dài mềm", "", "k"]
      ] },
    { n: "33", shot: "7.5", ch: 4, st: "couple", title: "Wide cũ, hai người ngồi cùng bàn", cam: "Wide · 3.5s", img: ["f33"],
      desc: "Đĩa của vợ nằm đúng chỗ laptop cũ. Lon #1 rõ bên cạnh.", vo: "VO: Cùng Coca-Cola dành chiếc bàn cho những tiếng.",
      it: [
        ["set", "Đúng góc và vị trí frame 14", "", "k"],
        ["ck", "Lon Coke #1 cạnh đĩa vợ", "Xoay mặt thiết kế về máy", "k"],
        ["ck", "Lon Coke của chồng", "", ""],
        ["mon", "Mâm cơm đầy bàn", "", "k"],
        ["set", "Dọn hết giấy tờ, laptop", "", ""]
      ] },
    { n: "34", shot: "9.1", ch: 4, st: "duy", title: "Dọc ngõ: Duy nâng lon Coke", cam: "Wide · 1.6s", img: ["f34"],
      desc: "Đồ ăn chuyền giữa các bàn. Phía xa có người giơ điện thoại chụp.", vo: "",
      it: [
        ["set", "3–4 bàn dọc ngõ, dây cờ", "", "k"],
        ["ck", "8–10 lon Coke", "Bàn Duy dùng lon #2", "kd"],
        ["ck", "Khăn đỏ bàn Duy", "", "t"],
        ["mon", "Mâm cỗ Bắc tiền cảnh", "Bánh chưng, giò, nem, xôi gấc", "k"],
        ["mon", "Món bàn hàng xóm", "Đơn giản hơn", ""],
        ["dc", "Điện thoại người chụp ảnh", "", ""],
        ["vc", "Duy: áo len hoặc sơ mi khoác", "Vải mỏng trông ấm", "k"],
        ["vp", "Mẹ Duy: áo len cổ lọ", "", "k"],
        ["vp", "Bố Duy, người nhà đeo kính", "", ""],
        ["ex", "6–7 hàng xóm: đồ ấm kiểu Bắc", "Không ai mặc đỏ", ""]
      ] },
    { n: "35", shot: "9.2", ch: 4, st: "duy", title: "Cận lon Coke chạm nhau", cam: "Cận · 0.8s", img: ["f35"],
      desc: "Lon #2 rõ. Đĩa nem chuyền qua phía dưới.", vo: "",
      it: [
        ["ck", "3 lon Coke #2", "Không trầy, xịt đọng nước", "kd"],
        ["mon", "Đĩa nem rán", "", "k"],
        ["dc", "Chén đĩa hoạ tiết xanh", "", ""],
        ["tc", "Tay áo Duy và bố mẹ", "", ""]
      ] },
    { n: "36", shot: "9.3", ch: 4, st: "duy", title: "Kéo ghế đẩu đỏ mời khách", cam: "Medium · 1.6s", img: ["f36"],
      desc: "Hàng xóm kéo ghế cạnh thùng Coke, gọi khách vào.", vo: "DIALOGUE: “Ngồi đây nè!”",
      it: [
        ["dc", "Ghế đẩu nhựa đỏ", "Dùng lại frame 45", "k"],
        ["ck", "Thùng Coke mở, thấy lon", "", "kd"],
        ["set", "Chừa khoảng trống một ghế", "", "k"],
        ["ck", "Lon Coke Duy uống", "", ""],
        ["vp", "Hàng xóm kéo ghế: áo khoác", "", "k"]
      ] },
    { n: "37", shot: "8.5", ch: 4, st: "anh", title: "Bàn hành lang: Anh và bạn xem điện thoại", cam: "Cận → wide · 2s", img: ["f37"],
      desc: "Anh chụp một tấm, chuyền máy cho bạn.", vo: "", warn: "Ghi chú đạo diễn: gọi video cho mẹ.",
      it: [
        ["dc", "Điện thoại của Anh", "", "k"],
        ["mh", "Màn hình điện thoại", "Ảnh hay video call?", "t"],
        ["ck", "Khăn Coke phủ bàn dài", "", "k"],
        ["ck", "8–10 lon Coke", "Lon thiết kế nào?", "dt"],
        ["mon", "Mâm sinh viên 6–8 đĩa", "", "t"],
        ["dc", "Chén đũa không đồng bộ", "", ""],
        ["ex", "5–6 bạn sinh viên", "Áo thun, áo khoác mỏng", ""]
      ] },
    { n: "38", shot: "2.5", ch: 4, st: "madame", title: "Madame gắp cho con gái", cam: "Medium two-shot · 1.5s", img: ["f38"],
      desc: "Madame chọn kỹ chỗ đặt từng miếng. Con gái làm mặt dỗi.", vo: "DIALOGUE: “Ăn miếng nữa đi!”",
      it: [
        ["mon", "Mâm cơm Madame", "", "k"],
        ["mon", "Miếng Madame gắp", "Dễ gắp, không rơi", "k"],
        ["dc", "Chén dĩa trắng chỉ vàng, đũa", "", ""],
        ["ck", "2 lon Coke", "Lon thiết kế nào?", "dt"],
        ["dc", "Bình hoa trên tủ phụ", "", "k"],
        ["vc", "Madame", "Cùng bộ frame 10?", "t"]
      ] },
    { n: "39", shot: "2.6", ch: 4, st: "madame", title: "Con gái gắp lại cho mẹ", cam: "Cận · 0.7s", img: ["f39"],
      desc: "Cận hai cái chén.", vo: "DIALOGUE: “Có mập đâu mà sợ!”",
      it: [
        ["dc", "2 chén trắng chỉ vàng, đũa", "", "k"],
        ["mon", "Cơm và miếng gắp sang", "", "k"],
        ["mk", "Nail hai mẹ con", "", ""]
      ] },
    { n: "40 A–B", shot: "5.5", ch: 4, st: "grab", title: "Nhà tài xế cười vang, chạm lon", cam: "Medium wide → medium close · 4s", img: ["f40a", "f40b"],
      desc: "Anh và em gái chạm lon. Lon #3 rõ.", vo: "",
      it: [
        ["ck", "Lon Coke #3", "", "kd"],
        ["ck", "3–4 lon khác", "", ""],
        ["mon", "Mâm đầy", "Bánh tét, chả giò, thịt kho, canh, gà", "k"],
        ["dc", "Chén dĩa mai đào, đũa", "", ""],
        ["dc", "Mũ bảo hiểm trên tủ sau", "", "k"],
        ["vc", "Tài xế", "Vẫn áo tài xế hay đã thay?", "t"],
        ["sx", "Bố tài xế, trẻ nhỏ", "Có lên hình không?", "t"]
      ] },
    { n: "41 A–B", shot: "4.7", ch: 4, st: "hoang", title: "Hoàng ngồi xuống, giơ máy ảnh", cam: "Wide · 3s", img: ["f41a", "f41b"],
      desc: "Hoàng ngồi vào ghế để dành, chụp một tấm.", vo: "VO: Cùng những người cả năm mới gặp,",
      it: [
        ["dc", "Máy ảnh của Hoàng", "Dùng một lần hay máy film?", "kt"],
        ["set", "Bàn dài kín người, một ghế trống", "", "kt"],
        ["mon", "Mâm bàn Hoàng", "", "t"],
        ["ck", "6–8 lon Coke", "Lon thiết kế nào?", "dt"],
        ["dc", "Chén dĩa đủ kiểu", "", ""],
        ["ex", "10 hàng xóm miền Tây", "Áo bà ba, sơ mi. Tránh đỏ", ""]
      ] },
    { n: "42", shot: "8.6", ch: 4, st: "anh", title: "Ảnh: Anh cười giữa bạn bè", cam: "Ảnh tĩnh · 0.6s", img: ["f42"],
      desc: "Cổ áo thêu thấy rõ.", vo: "VO: Những câu chuyện cả năm mới kể,",
      it: [
        ["vc", "Áo dài thêu cổ", "Tâm điểm ảnh", "k"],
        ["ck", "Lon Coke, khăn đỏ", "", "k"],
        ["mon", "Chén cơm, tô đồ ăn", "", ""],
        ["sx", "Chụp film 35mm và Dazz Cam", "", ""]
      ] },
    { n: "43", shot: "2.7", ch: 4, st: "madame", title: "Ảnh: Madame cười, đũa còn giơ", cam: "Ảnh tĩnh · 0.6s", img: ["f43"],
      desc: "Bình hoa phía sau.", vo: "",
      it: [
        ["dc", "Bình hoa sau vai", "", "k"],
        ["ck", "2 lon Coke", "", "k"],
        ["mon", "Mâm cơm", "", ""]
      ] },
    { n: "44", shot: "4.8", ch: 4, st: "hoang", title: "Ảnh: Hoàng và bà hàng xóm cười", cam: "Ảnh tĩnh · 0.6s", img: ["f44"],
      desc: "Đĩa đồ ăn chuyền dọc bàn.", vo: "",
      it: [
        ["mon", "Đĩa đồ ăn chuyền tay", "", "k"],
        ["ck", "2 lon Coke", "", "k"],
        ["dc", "Chén, đĩa, đũa", "", ""]
      ] },
    { n: "45", shot: "9.4", ch: 4, st: "duy", title: "Ảnh: khách ngồi ghế đẩu đỏ", cam: "Ảnh tĩnh · 0.6s", img: ["f45"],
      desc: "Khách cầm Coke, cười với nhà Duy.", vo: "",
      it: [
        ["dc", "Ghế đẩu đỏ", "", "k"],
        ["ck", "Lon Coke", "", "k"],
        ["mon", "Canh măng, nem rán", "", ""],
        ["vp", "Khách nước ngoài: áo khoác nhẹ", "", "k"]
      ] },
    { n: "46.1–46.4", shot: "", ch: 4, st: "montage", title: "Ảnh bữa Tết các vùng miền", cam: "Ảnh tĩnh", img: ["f46_1", "f46_2", "f46_3", "f46_4"],
      desc: "Mỗi ảnh một cái bàn, có người, đồ ăn và Coke.", vo: "VO: Mọi thứ khác, có thể chờ.", warn: "Ảnh trên board là ảnh AI tham khảo. Chưa chốt.",
      it: [
        ["sx", "Chốt danh sách ảnh và nơi chụp", "", "t"],
        ["set", "46.1 Sân hiên Đà Lạt", "", "t"],
        ["mon", "46.1 Lẩu", "", "t"],
        ["ck", "46.1 Khăn Coke, 4–5 lon", "", "t"],
        ["ex", "46.1 Bốn bạn trẻ áo len", "", "t"],
        ["set", "46.2 Công trường, bàn xếp", "", "t"],
        ["ex", "46.2 Bốn công nhân, mũ bảo hộ", "", "t"],
        ["mon", "46.2 Cơm cà mèn, bánh chưng", "", "t"],
        ["set", "46.3 Hiên nhà ven biển", "", "t"],
        ["mon", "46.3 Mâm hải sản", "", "t"],
        ["ex", "46.3 Gia đình bốn người", "", "t"],
        ["dc", "46.4 Laptop gọi video", "", "tb"],
        ["ck", "46.4 Ly Coke đá, lon Coke", "", "t"],
        ["mon", "46.4 Đĩa bánh chưng", "", "t"],
        ["ex", "46.4 Chàng trai sơ mi đỏ đô", "", "t"]
      ] },
    { n: "47", shot: "7.7", ch: 4, st: "couple", title: "Ảnh cuối: vợ chồng cười bên mâm cơm", cam: "Ảnh tĩnh · 1.3s", img: ["f47"],
      desc: "Hai lon Coke bên cạnh.", vo: "",
      it: [
        ["ck", "2 lon Coke #1", "", "k"],
        ["mon", "Mâm cơm", "", "k"],
        ["mon", "Đĩa gà", "", "t"]
      ] },
    { n: "48", shot: "10.1", ch: 4, st: "montage", title: "End card Coca-Cola", cam: "Graphic · 3s", img: ["f48"],
      desc: "Agency cấp artwork.", vo: "VO: Coca-Cola. Cùng Ăn Tết trước, Mọi thứ để sau.",
      it: [
        ["sx", "Artwork end card", "", ""]
      ] },
    { n: "49", shot: "", ch: 4, st: "montage", title: "After Credit", cam: "Match cut · 3s", img: ["f49"],
      desc: "Bàn bừa bộn rồi cùng bàn đó đầy người.", vo: "", warn: "Chưa chốt có quay riêng không.",
      it: [
        ["sx", "Chốt có quay After Credit không", "", "t"],
        ["set", "Chụp ảnh hai trạng thái của 6 bàn", "", ""]
      ] }
  ]
};
