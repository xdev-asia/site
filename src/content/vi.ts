import type { Content } from "./types";

const UPDATED = "Có hiệu lực từ 24/12/2026";

export const vi: Content = {
  meta: {
    home: { title: "Trần Đức Duy: Solution Architect làm ứng dụng", description: "Trần Đức Duy thiết kế nền tảng y tế và bảo hiểm, và qua xDev làm các ứng dụng như xEdge, trợ lý AI chạy ngay trên máy, và Hungi, trợ lý học ngôn ngữ." },
    apps: { title: "Sản phẩm · xDev", description: "Các ứng dụng và công cụ cho lập trình viên của xDev: xEdge, Hungi, xDev UI và ML nhìn là hiểu." },
    xedge: {
      title: "xEdge: Trợ lý AI trên máy · xDev",
      description: "xEdge dùng mô hình của Apple có sẵn trong iPhone, iPad: hỏi về tài liệu, tóm tắt bản ghi âm, quét giấy tờ, dịch. Không phải tải mô hình trò chuyện. Không cần tài khoản.",
      image: "/assets/apps/xedge/share.jpg",
      imageSize: [1024, 500],
    },
    "xedge-model": {
      title: "xEdge E2B v1: Gemma 4 tinh chỉnh để gọi công cụ trên máy · xDev",
      description: "Bản tinh chỉnh Gemma 4 E2B của Google, làm cho xEdge 1.x, gọi công cụ của ứng dụng từ yêu cầu tiếng Việt: kết quả trên 61 yêu cầu kiểm tra, cách huấn luyện trên một chiếc MacBook, và những việc chưa làm.",
    },
    "xedge-dataset": {
      title: "Bộ dữ liệu gọi công cụ của xEdge: 3.000 hội thoại tổng hợp · xDev",
      description: "Xem 3.000 hội thoại gọi công cụ tổng hợp bằng tiếng Việt và tiếng Anh, cùng 61 yêu cầu kiểm tra đứng sau mô hình tinh chỉnh cho xEdge.",
    },
    terms: { title: "Điều khoản sử dụng · xDev", description: "Điều khoản áp dụng cho mọi ứng dụng, trang web và dịch vụ của xDev." },
    privacy: { title: "Chính sách quyền riêng tư · xDev", description: "Mỗi ứng dụng, trang web và dịch vụ của xDev làm gì với dữ liệu của bạn." },
    support: { title: "Hỗ trợ · xDev", description: "Cách nhận trợ giúp cho ứng dụng của xDev." },
    "delete-account": { title: "Xoá tài khoản Hungi · xDev", description: "Cách xoá tài khoản Hungi và dữ liệu học tập, có hoặc không cần ứng dụng." },
    brand: { title: "Thương hiệu · xDev", description: "Logo xDev, logo của các hệ thống con, màu và quy tắc dùng, kèm file tải về." },
    roadmap: {
      title: "Lộ trình tự học LLM, RAG và Agent · xDev",
      description: "Lộ trình 12 tuần, chỉ dùng khoá học miễn phí: LLM, embedding, RAG, agent, MCP, bảo mật, đánh giá và quan trắc. Mỗi tuần có bài lab và tiêu chí hoàn thành.",
    },
    notFound: { title: "Không tìm thấy trang · xDev", description: "Trang này không tồn tại." },
  },
  nav: {
    skip: "Tới nội dung",
    menu: "Menu",
    main: "Chính",
    apps: "Sản phẩm",
    work: "Nền tảng",
    personas: "Persona",
    writing: "Bài viết",
    brand: "Thương hiệu",
    terms: "Điều khoản",
    privacy: "Quyền riêng tư",
    support: "Hỗ trợ",
    deleteAccount: "Xoá tài khoản",
    legal: "Pháp lý",
    contents: "Trong trang này",
    otherLang: "English",
    email: "Email cho Duy",
    seeApps: "Xem sản phẩm",
    research: "AI Research",
    seeRoadmap: "Xem lộ trình",
    home: "Trang chủ xDev",
    theme: "Đổi giao diện sáng hoặc tối",
    footer: "Trang",
  },
  home: {
    title: "Trần Đức Duy, Solution Architect làm ứng dụng",
    lead: "Hơn 10 năm làm sản phẩm phần mềm. Mình thiết kế các nền tảng y tế và bảo hiểm, và qua xDev mình làm công cụ AI, ứng dụng và chia sẻ lại những gì mình học được.",
    proof: "Đang làm Hungi, trợ lý học ngôn ngữ cho iOS và Android.",
    apps: {
      title: "Sản phẩm của xDev.",
      more: "Cho người học và cho lập trình viên.",
      toolsTitle: "Cho lập trình viên",
      items: {
        xedge: {
          label: "xEdge",
          title: "xEdge là trợ lý AI chạy ngay trên iPhone, iPad",
          body: "Hỏi về tài liệu, tóm tắt bản ghi âm, quét giấy tờ và dịch, bằng mô hình của Apple có sẵn trong iPhone, iPad. Không phải tải mô hình trò chuyện, không cần tài khoản.",
          status: "Có trên App Store",
          cta: "Xem xEdge",
        },
        sayitok: {
          label: "Hungi",
          alt: "Buổi sáng ở một quán nhỏ bên biển Phú Quốc: một cô ngoài năm mươi tuổi nói một câu tiếng Anh vào điện thoại, chú cún Hungi ngồi trên bàn, đưa chân lên tai lắng nghe.",
          status: "Đã có trên App Store",
          cta: "Xem Hungi",
          title: "Hungi dạy nghe, nói, đọc, viết",
          body: "Trợ lý học ngôn ngữ cho người Việt: chú cún Hungi nghe từng câu bạn nói và chấm ngay. Mỗi bài đi một vòng nói, nghe, đọc, viết. Tiếng Anh từ con số 0 tới C2, tiếng Nhật có các bài đầu. Miễn phí trên App Store cho iPhone và iPad; bản Android đang thử nghiệm trên Google Play.",
        },
        ui: {
          label: "xDev UI",
          title: "xDev UI làm nên giao diện xDev",
          body: "Design token và component React cho các ứng dụng xDev. Tài liệu ở [ui.xdev.asia](https://ui.xdev.asia), mã nguồn trên [GitHub](https://github.com/xdev-asia/xdev-ui).",
        },
        ml: {
          label: "ML nhìn là hiểu",
          title: "ML nhìn là hiểu dạy AI",
          body: "Học máy học qua các thuật toán viết tay bằng Python, không dùng thư viện. Mã nguồn trên [GitHub](https://github.com/tdduydev/ml-nhin-la-hieu).",
        },
      },
    },
    work: {
      title: "Nền tảng y tế và bảo hiểm",
      body: "Là Solution Architect, mình thiết kế các nền tảng này từ đầu tới cuối: kiến trúc, tích hợp giữa các hệ thống và hạ tầng mà chúng chạy trên đó.",
      link: { label: "Xem hồ sơ trên LinkedIn", href: "https://www.linkedin.com/in/duydev" },
      portraitAlt: "Trần Đức Duy mặc áo vest tối, khoanh tay, mỉm cười",
      figures: [
        { value: "10+", label: "năm làm sản phẩm phần mềm" },
        { value: "13", label: "thuật toán máy học viết tay bằng Python" },
        { value: "600", label: "điểm tối đa của bài kiểm tra Hungi, theo CEFR" },
      ],
    },
    personas: {
      title: "Bốn persona từ tranh của chính mình.",
      more: "Những vai mình đổi qua lại: dẫn dắt, kiến trúc, AI và thiết kế.",
      items: [
        { name: "Duy Tran", role: "Cyber CEO", alt: "Duy Tran trong vai Cyber CEO, đeo kính râm tròn, phía sau là thành phố neon" },
        { name: "Code Duy", role: "System Architect", alt: "Code Duy trong vai System Architect, mặc hoodie, phía sau là mã nguồn màu xanh" },
        { name: "Neo Tran", role: "AI Engineer", alt: "Neo Tran trong vai AI Engineer, đeo kính trong, phía sau là sơ đồ mạng" },
        { name: "Pixel Duy", role: "Cyber Designer", alt: "Pixel Duy trong vai Cyber Designer, đội mũ len, đeo tai nghe" },
      ],
    },
    writing: {
      title: "Bài viết về phần mềm và AI",
      body: "Bài viết của mình bằng tiếng Việt. Mình cũng chia sẻ với tên Học cùng Duy trên Facebook.",
      items: [
        { title: "Ai sẽ chịu trách nhiệm cho kết quả từ AI?", source: "chungta.vn", href: "https://chungta.vn/goc-nhin/ai-se-chiu-trach-nhiem-cho-ket-qua-tu-ai-1141602.html" },
        { title: "Học cùng Duy", source: "Facebook", href: "https://www.facebook.com/duydev/" },
      ],
      photoAlt: "Trần Đức Duy mặc áo hoodie tối, khoanh tay, mỉm cười",
    },
    close: {
      title: "Hợp tác, tư vấn kiến trúc và góp ý ứng dụng",
      line: "Viết bằng tiếng Việt hoặc tiếng Anh tới duy@xdev.asia.",
    },
  },

  apps: {
    title: "Sản phẩm của xDev",
    lede: "Hai ứng dụng cho điện thoại, và hai dự án mã nguồn mở cho lập trình viên.",
  },

  xedge: {
    name: "xEdge: Trợ lý AI trên máy",
    lead: "Hỏi về tài liệu và ảnh của bạn, tóm tắt bản ghi âm, quét giấy tờ và dịch. xEdge dùng mô hình của Apple có sẵn trong iPhone, iPad, nên bạn không phải tải mô hình trò chuyện.",
    chips: ["Chạy trên máy", "Dùng mô hình có sẵn của Apple", "Không cần tài khoản"],
    heroAlt: "Màn Hôm nay: hai việc từ một bản ghi âm cần xem, bốn nút (Ghi âm & tóm tắt, Quét giấy tờ, Dịch, Hỏi về ảnh), và danh sách trong ngày gồm một việc cần làm và số tiền đã chi.",
    get: {
      ios: "Tải về trên App Store",
      iosNoLink: "Có trên App Store — tìm xEdge",
      note: "xEdge có trên App Store cho iPhone và iPad.",
    },
    local: {
      title: "AI có sẵn trong máy bạn.",
      body: "xEdge dùng mô hình đi kèm Apple Intelligence. Khi mô hình và tệp giọng nói cho ngôn ngữ của bạn đã có trên máy, bốn việc này dùng được mà không cần mạng.",
      items: [
        { title: "Trò chuyện", body: "Bạn hỏi, câu trả lời được viết ngay trên máy." },
        { title: "Tài liệu", body: "Thêm tệp PDF, Word, văn bản hoặc CSV rồi hỏi về nó. Câu trả lời có ghi nguồn." },
        { title: "Ảnh", body: "Đọc chữ trong ảnh. Từ iOS 27, hỏi được cả về tấm ảnh." },
        { title: "Bản ghi âm", body: "Chép lời bản ghi âm thành chữ và tóm tắt." },
      ],
    },
    screens: {
      title: "Bên trong ứng dụng.",
      note: "Ảnh chụp màn hình thật của bản 2.1, dùng dữ liệu mẫu. Các bản trước có giao diện khác.",
      items: [
        { key: "ask", caption: "Hỏi, rồi mở nguồn của câu trả lời.", alt: "Màn Hỏi: câu hỏi \"Tiền cọc thuê nhà là bao nhiêu?\", câu trả lời 12.000.000 đồng, bên dưới là tài liệu nguồn Hợp đồng thuê nhà." },
        { key: "library", caption: "Bản ghi âm, giấy tờ, hoá đơn và việc cần làm ở một nơi.", alt: "Màn Thư viện: một bản ghi âm có hai việc cần làm, một hoá đơn quán cà phê, một việc cần làm và một hợp đồng thuê nhà đã quét, mỗi mục có giờ và nhãn." },
        { key: "find", caption: "Mọi công cụ trong một danh sách.", alt: "Màn Tìm: danh sách công cụ như Scan tài liệu, PDF, Hoá đơn thành chi tiêu, Quét mã, Chữ trong ảnh và Dịch, mỗi dòng ghi dùng được trên mọi máy hay một phần cần AI Apple." },
      ],
    },
    tools: {
      title: "Công cụ cho việc hằng ngày.",
      body: "Mỗi mục dưới đây là một phần của ứng dụng.",
      model: "Thử nghiệm trước đây: mô hình Gemma 4 tinh chỉnh cho xEdge 1.x",
      items: [
        { title: "Ghi âm", body: "Ghi cuộc họp hoặc bài giảng, nhận phần chữ và bản tóm tắt." },
        { title: "Quét và PDF", body: "Biến giấy tờ thành PDF tìm được chữ; gộp, tách, nén và ký." },
        { title: "Hoá đơn và sổ theo dõi", body: "Chụp hoá đơn là ghi khoản chi. Có cả danh sách và thói quen." },
        { title: "Chữ trong ảnh", body: "Chép chữ từ ảnh, thêm sự kiện vào lịch, hoặc lưu danh thiếp vào danh bạ." },
        { title: "Dịch và phiên dịch", body: "Dịch chữ, ảnh, biển hiệu, hoặc nói chuyện bằng hai thứ tiếng." },
        { title: "Viết", body: "Tóm tắt một đoạn văn, hoặc viết lại cho gọn hơn, lịch sự hơn." },
        { title: "Báo cáo", body: "Viết báo cáo từ các tài liệu bạn chọn." },
        { title: "Dọn ảnh", body: "Tìm ảnh trùng, ảnh mờ. Bạn chọn ảnh cần xoá và iOS hỏi lại để xác nhận." },
        { title: "Siri, widget và chia sẻ", body: "Mở công cụ bằng Siri hoặc widget, hoặc chia sẻ tệp từ ứng dụng khác sang xEdge." },
      ],
    },
    optional: {
      title: "Kết nối do bạn tự bật.",
      body: "xEdge chỉ dùng những mục này khi bạn chọn.",
      items: [
        { title: "Tài khoản đám mây của bạn", body: "Chọn tệp và email từ Google Drive, Gmail, OneDrive, Outlook hoặc Dropbox. Chúng được tải thẳng về máy bạn." },
        { title: "Trang web", body: "Bạn đưa link, xEdge tải trang đó về để đọc." },
        { title: "Gói giọng nói", body: "Tệp thêm để chép lời và tách người nói, tải một lần." },
        { title: "Sao lưu", body: "Bản sao lưu mã hoá trong iCloud Drive của chính bạn, với mật khẩu bạn đặt. Thuộc gói Không quảng cáo." },
      ],
    },
    privacy: {
      title: "Riêng tư từ thiết kế.",
      body: "Cuộc trò chuyện, tài liệu, ảnh và bản ghi âm được xử lý trên máy bạn. xDev không nhận chúng.",
      points: [
        "Không cần tài khoản.",
        "Ứng dụng gửi thống kê sử dụng và báo cáo lỗi tới Google Firebase. Bạn tắt được trong Cài đặt.",
        "Gói miễn phí có quảng cáo của Google AdMob. Cuộc trò chuyện, tài liệu, ảnh và bản ghi âm của bạn không được dùng cho quảng cáo.",
      ],
      policy: "Chính sách quyền riêng tư của xEdge",
      support: "Hỗ trợ",
    },
    plans: {
      title: "Miễn phí, hoặc Không quảng cáo.",
      body: "Trò chuyện không giới hạn số lượt mỗi ngày ở mọi gói.",
      plans: [
        { name: "Miễn phí", kind: "Dùng được mọi tính năng AI", lines: ["Có banner, thỉnh thoảng có quảng cáo toàn màn hình sau khi xong một việc", "3 báo cáo mỗi ngày", "Mỗi bản ghi âm tối đa 30 phút", "Kết nối 1 tài khoản đám mây"] },
        { name: "Không quảng cáo", kind: "Đăng ký theo tháng", lines: ["Không quảng cáo", "Không giới hạn báo cáo và tài khoản đám mây", "Mỗi bản ghi âm tối đa 3 giờ", "Sao lưu và khoá ứng dụng"] },
        { name: "Không quảng cáo trọn đời", kind: "Mua một lần", lines: ["Mọi thứ của gói Không quảng cáo", "Không gia hạn"] },
      ],
      note: "Giá khác nhau theo khu vực nên không ghi ở đây. App Store hiện giá trước khi bạn mua. Hạn mức có thể thay đổi.",
    },
    requirements: {
      title: "Bạn cần gì.",
      items: [
        { term: "Thiết bị", value: "iPhone 15 Pro trở lên, iPad chip M1 trở lên, hoặc iPad mini (A17 Pro), chạy iOS 17 trở lên." },
        { term: "Trò chuyện, tóm tắt, viết lại", value: "iOS 26 trở lên, đã bật Apple Intelligence và dùng ngôn ngữ được hỗ trợ." },
        { term: "Hỏi về ảnh", value: "iOS 27 trở lên, đã bật Apple Intelligence." },
        { term: "Khi không có Apple Intelligence", value: "Vẫn dùng được quét giấy tờ, PDF, đọc chữ từ ảnh, sổ theo dõi và dọn ảnh." },
      ],
    },
    contact: {
      title: "Tải xEdge.",
      body: "Câu hỏi và góp ý: [asia.xdev@gmail.com](mailto:asia.xdev@gmail.com?subject=xEdge).",
    },
  },

  xedgeModel: {
    kicker: "xEdge 1.x · mô hình thử nghiệm",
    title: "Mô hình Gemma 4 được tinh chỉnh để dùng công cụ của xEdge 1.x",
    lead: "xEdge 1.x chạy mô hình Gemma 4 E2B của Google ngay trên điện thoại. Đây là bản tinh chỉnh làm cho xEdge 1.x, chọn đúng công cụ cho một yêu cầu tiếng Việt ngay lần đầu mà không cần bật chế độ suy nghĩ vốn chậm. Đây là bản thử nghiệm, các tệp đều công khai. Từ bản 2.0, xEdge dùng mô hình của Apple có sẵn trong iPhone, iPad và không nạp mô hình này.",
    chips: [
      "Dựa trên Gemma 4 E2B",
      "Tiếng Việt và tiếng Anh",
      "Apache-2.0",
    ],
    links: {
      model: "Mô hình trên Hugging Face",
      dataset: "Bộ dữ liệu trên Hugging Face",
      code: "Mã nguồn trên GitHub",
      browse: "Xem dữ liệu huấn luyện",
    },
    results: {
      title: "Kết quả trên 61 yêu cầu.",
      body: "Mỗi yêu cầu được gửi một lần, kèm lời nhắc hệ thống của ứng dụng và 15 công cụ. Một yêu cầu được tính là đạt khi lần gọi công cụ đầu tiên của mô hình đúng tên và đúng tham số, hoặc khi mô hình không gọi công cụ nào cho yêu cầu không cần công cụ.",
      columns: [
        "Cấu hình",
        "Đúng công cụ",
        "Đúng công cụ và tham số",
        "Thời gian cho 61 yêu cầu",
      ],
      setups: [
        "Gemma 4 E2B bản gốc",
        "Gemma 4 E2B, thêm quy tắc dùng công cụ vào lời nhắc",
        "Gemma 4 E2B, bật suy nghĩ",
        "xEdge E2B v1 (đã tinh chỉnh)",
      ],
      caveats: [
        "Dữ liệu huấn luyện được sinh cho đúng 15 công cụ và đúng các kiểu yêu cầu của bộ kiểm tra, sau khi đã xem bản gốc sai ở đâu. Không yêu cầu kiểm tra nào nằm trong dữ liệu huấn luyện, nhưng hai bộ không độc lập với nhau: hãy coi 97% là mức trần.",
        "Điểm số là của bản trọng số đầy đủ, đo trên MacBook. Tệp 4-bit dành cho điện thoại chưa được chấm điểm và chưa chạy trên điện thoại.",
        "61 yêu cầu, mỗi cấu hình chạy một lần: chênh lệch vài điểm là nhiễu.",
        "Chỉ đo việc gọi công cụ. Trò chuyện thông thường, ảnh và âm thanh chưa được kiểm tra sau khi tinh chỉnh.",
      ],
    },
    how: {
      title: "Cách làm.",
      body: "Mọi bước đều chạy trên một chiếc MacBook (M3 Max, bộ nhớ 36 GB). Mã nguồn và dữ liệu đều công khai.",
      items: [
        { title: "Dữ liệu tổng hợp", body: "3.000 hội thoại do một đoạn mã viết ra từ các mẫu câu: khoảng 95% tiếng Việt và 5% tiếng Anh, trải trên 15 công cụ. Không có hội thoại thật của người dùng." },
        { title: "Một bộ điều chỉnh nhỏ", body: "LoRA hạng 16 trên các lớp attention của phần ngôn ngữ: 5,4 triệu tham số được huấn luyện trên tổng số 5,1 tỉ. Phần xử lý ảnh và âm thanh giữ nguyên." },
        { title: "Hai tiếng rưỡi", body: "185 bước, mỗi bước 8 hội thoại, đi qua một nửa dữ liệu một lần. Độ lỗi trên 40 hội thoại giữ riêng giảm từ 0,35 xuống 0,057." },
        { title: "Một tệp cho điện thoại", body: "Bộ điều chỉnh được gộp vào mô hình rồi chuyển thành tệp .litertlm 3,12 GB với trọng số 4-bit, định dạng mà xEdge 1.x nạp được." },
      ],
    },
    samples: {
      title: "Dữ liệu trông như thế nào.",
      body: "Hai trong 3.000 hội thoại huấn luyện: yêu cầu, lần gọi công cụ mà mô hình phải viết ra, kết quả ứng dụng trả về, và câu trả lời.",
    },
    limits: {
      title: "Những việc chưa làm.",
      body: "Đây là phiên bản đầu tiên, được công bố để ai cũng kiểm tra được.",
      points: [
        "Tệp chưa được chạy trong xEdge 1.x trên điện thoại.",
        "xEdge 1.x mặc định dùng các mô hình Gemma 4 gốc của Google, không dùng bản này.",
        "Tệp nặng hơn bản của chính Google 0,5 GB, vì bản của Google dùng cách nén trộn 2, 4 và 8-bit.",
        "Chưa có bộ kiểm tra mới, được viết mà không nhìn vào dữ liệu huấn luyện.",
      ],
    },
    browser: {
      title: "Bộ dữ liệu gọi công cụ của xEdge",
      lead: "Toàn bộ hội thoại huấn luyện và yêu cầu kiểm tra đứng sau mô hình đã tinh chỉnh. Dữ liệu là tổng hợp: một đoạn mã viết ra từ các mẫu câu, không có hội thoại thật của người dùng.",
      noscript: "Trình xem này cần JavaScript. Bạn có thể đọc cùng các tệp đó trên Hugging Face, trong bộ dữ liệu xdev-asia/xedge-tool-calls-vi.",
      back: "Về mô hình",
      tabTrain: "Hội thoại huấn luyện",
      tabTest: "Bộ kiểm tra và kết quả",
      search: "Tìm kiếm",
      searchHint: "Chữ trong tin nhắn bất kỳ",
      language: "Ngôn ngữ",
      all: "Tất cả",
      vietnamese: "Tiếng Việt",
      english: "Tiếng Anh",
      tool: "Công cụ được gọi",
      noTool: "(không gọi công cụ)",
      loading: "Đang tải các hội thoại…",
      error: "Không tải được dữ liệu. Hãy tải lại trang để thử lại.",
      empty: "Không có hội thoại nào khớp với bộ lọc.",
      count: "{n} trên {total} hội thoại",
      page: "Trang {n} trên {total}",
      prev: "Trước",
      next: "Sau",
      toolCall: "Gọi công cụ",
      result: "Kết quả",
      offered: "Có {n} công cụ",
      context: "Lời nhắc hệ thống và các công cụ được đưa ra",
      testNote: "61 yêu cầu, mỗi yêu cầu được chấm theo lần gọi công cụ đầu tiên của mô hình. ✓ đúng công cụ và tham số, ~ đúng công cụ nhưng sai tham số, ✗ sai. Chọn một dòng để đọc từng cấu hình đã viết gì.",
      request: "Yêu cầu",
      expected: "Công cụ mong đợi",
      total: "Đúng công cụ và tham số",
      none: "(không)",
      or: "hoặc",
      runs: [
        "Bản gốc",
        "Thêm quy tắc",
        "Bật suy nghĩ",
        "Đã tinh chỉnh",
      ],
    },
  },

  terms: {
    title: "Điều khoản sử dụng",
    stamp: `Mọi ứng dụng, trang web và dịch vụ của xDev · ${UPDATED}`,
    summary:
      "Bạn được dùng các ứng dụng xDev cho công việc của mình, ở nhà hay ở công ty. Phần mã nguồn mở giữ giấy phép riêng của nó. Ứng dụng được cung cấp nguyên trạng, không kèm bảo hành. Hãy sao lưu trước khi để bất kỳ ứng dụng nào thay đổi hoặc xoá tệp.",
    sections: [
      {
        id: "scope",
        title: "Phạm vi của điều khoản",
        blocks: [
          "Điều khoản này là thoả thuận giữa bạn và xDev (\"chúng tôi\"). Nó áp dụng cho mọi ứng dụng, trang web và dịch vụ trực tuyến do chúng tôi phát hành và có dẫn tới trang này: tài khoản xDev, các ứng dụng Hungi, xEdge, Hungi Words, Hungi Kanji và trang web này. Dưới đây gọi chung là \"ứng dụng\".",
          "Khi cài đặt hoặc sử dụng ứng dụng, bạn chấp nhận điều khoản này. Nếu không chấp nhận, bạn đừng sử dụng ứng dụng.",
          "Một ứng dụng có thể có thêm điều khoản riêng, hiển thị trong ứng dụng hoặc trên trang cửa hàng của nó. Chỗ nào khác với trang này thì điều khoản riêng được áp dụng cho ứng dụng đó.",
        ],
      },
      {
        id: "licence",
        title: "Quyền sử dụng ứng dụng",
        blocks: [
          "Chúng tôi cấp cho bạn quyền cài đặt và sử dụng từng ứng dụng trên thiết bị bạn sở hữu hoặc quản lý, cho mục đích cá nhân hoặc công việc. Quyền này mang tính cá nhân, không độc quyền và không chuyển nhượng được.",
          "Bạn không được bán, cho thuê hay cấp phép lại ứng dụng, không được gỡ các thông báo bản quyền, và không được giới thiệu ứng dụng như sản phẩm của mình. Điều này không hạn chế những gì giấy phép mã nguồn mở cho phép (xem mục tiếp theo).",
        ],
      },
      {
        id: "open-source",
        title: "Phần mềm mã nguồn mở",
        blocks: [
          "Một phần của các ứng dụng là mã nguồn mở. Mã nguồn nằm tại [github.com/xdev-asia](https://github.com/xdev-asia), và mỗi kho ghi rõ giấy phép của nó (ví dụ Apache-2.0 cho xDev UI).",
          "Với phần mã nguồn đó, giấy phép mã nguồn mở được áp dụng và được ưu tiên hơn điều khoản này. Điều khoản này vẫn áp dụng cho bản ứng dụng đã đóng gói do chúng tôi phân phối và cho các dịch vụ trực tuyến của chúng tôi.",
        ],
      },
      {
        id: "accounts",
        title: "Tài khoản",
        blocks: [
          "Phần lớn ứng dụng chạy được mà không cần tài khoản. Một số dịch vụ cần tài khoản xDev, bạn tạo bằng cách đăng nhập với GitHub, Google hoặc đường dẫn gửi qua email.",
          "Hãy giữ an toàn thông tin đăng nhập và báo cho chúng tôi nếu bạn nghĩ có người khác đang dùng tài khoản của bạn. Bạn có thể xoá tài khoản bất cứ lúc nào trong ứng dụng hoặc bằng cách viết cho chúng tôi.",
        ],
      },
      {
        id: "paid",
        title: "Tính năng trả phí",
        blocks: [
          "Các ứng dụng liệt kê trên trang này dùng miễn phí. Hai ứng dụng có gói trả phí tuỳ chọn, mô tả ở mục của chúng bên dưới: Hungi Plus, và xEdge Không quảng cáo. Nếu chúng tôi có gói hoặc giao dịch trả phí khác, bạn sẽ thấy giá và nội dung trước khi thanh toán, và điều khoản hiển thị tại thời điểm đó áp dụng cho giao dịch.",
        ],
      },
      {
        id: "sayitok",
        title: "Hungi",
        blocks: [
          "Hungi là ứng dụng học ngôn ngữ của xDev. Ứng dụng hiện dạy tiếng Anh; tiếng Nhật mới có các bài đầu tiên.",
          "Toàn bộ khoá học, từ điển, ôn tập và bài kiểm tra đầu vào của Hungi là miễn phí. Bản miễn phí có quảng cáo (iPhone và Android) và giới hạn số lượt dùng gia sư AI, cố vấn AI và dịch qua máy chủ mỗi ngày.",
          "**Hungi Plus** là gói đăng ký tự động gia hạn: theo tháng, theo năm, hoặc gói Gia đình theo năm (chia sẻ qua Chia sẻ trong gia đình của Apple).",
          {
            list: [
              "Tiền được trừ vào tài khoản Apple ID khi bạn xác nhận mua. Gói tự gia hạn trừ khi bạn tắt tự động gia hạn ít nhất 24 giờ trước khi kỳ hiện tại kết thúc; tài khoản bị trừ tiền cho kỳ tiếp theo trong vòng 24 giờ trước khi kỳ hiện tại kết thúc.",
              "Gói năm có thể kèm 7 ngày dùng thử miễn phí cho lần đăng ký đầu tiên. Nếu không huỷ trước khi hết dùng thử, gói chuyển sang trả phí. Phần dùng thử còn lại mất khi bạn mua gói khác.",
              "Quản lý và huỷ gói trong Cài đặt iPhone → tên của bạn → Đăng ký, hoặc trong ứng dụng tại Tôi → Cài đặt → Gói học. Hoàn tiền do Apple xử lý theo chính sách của App Store.",
              "Điều khoản sử dụng chuẩn của Apple ([EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)) cũng áp dụng cho bản iPhone.",
            ],
          },
          "**Nội dung do AI tạo.** Một số nội dung trong Hungi được AI viết hoặc chấm: câu ví dụ, mục từ điển nằm ngoài danh sách từ của ứng dụng, câu trả lời của gia sư và cố vấn AI, và phần chấm điểm nói và viết của bạn. Nội dung này có thể sai hoặc chưa đầy đủ. Hungi là công cụ hỗ trợ luyện tập, không phải lời khuyên chuyên môn, và không thay thế giáo viên.",
          "**Kết quả trình độ là ước tính.** Trình độ CEFR từ bài kiểm tra đầu vào và điểm 0–600 của \"Kiểm tra trình độ\" là ước tính để định hướng việc luyện tập. Đây không phải chứng chỉ chính thức và không thay thế các kỳ thi như IELTS, TOEIC hay Cambridge.",
          {
            id: "sayitok-sources",
            text: "**Kiểm tra từ điển.** Mục từ điển do AI viết được kiểm tra tự động với các nguồn dữ liệu mở:",
          },
          {
            list: [
              "từ loại, đối chiếu với [Open English WordNet](https://github.com/globalwordnet/english-wordnet), giấy phép CC BY 4.0;",
              "phát âm kiểu Mỹ, đối chiếu với [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict), giấy phép kiểu BSD.",
            ],
          },
          "Mục từ không qua được bước kiểm tra vẫn có thể hiển thị và được đưa vào hàng chờ để người kiểm duyệt. Nghĩa tiếng Việt được người kiểm duyệt dần theo thời gian.",
          "**Đồng ý điều khoản.** Bạn đồng ý với các điều khoản này và [Chính sách quyền riêng tư](/vi/privacy/) khi đánh dấu vào ô đồng ý lúc tạo tài khoản trong ứng dụng. Nếu bạn tiếp tục dùng ứng dụng sau khi điều khoản thay đổi, bạn đồng ý với phiên bản mới kể từ ngày hiệu lực ghi ở đầu trang này.",
        ],
      },
      {
        id: "xedge",
        title: "xEdge",
        blocks: [
          "xEdge là trợ lý AI của xDev, chạy ngay trên iPhone, iPad. Ứng dụng dùng miễn phí và không cần tài khoản.",
          "**Gói miễn phí.** Gói miễn phí dùng được mọi tính năng AI. Gói này có quảng cáo: banner ở màn chính và các màn danh sách, thỉnh thoảng một quảng cáo toàn màn hình sau khi xong một nhiệm vụ, báo cáo hoặc ảnh, và quảng cáo có thưởng mà bạn có thể chọn xem. Gói có hạn mức, ví dụ số báo cáo mỗi ngày, độ dài mỗi bản ghi âm và số tài khoản đám mây kết nối; các hạn mức này có thể thay đổi.",
          "**Gói Không quảng cáo.** Bạn mua được theo hai cách: đăng ký theo tháng, tự động gia hạn, hoặc mua một lần. Gói này bỏ quảng cáo, nâng hạn mức, và thêm tính năng tạo bản sao lưu và khoá ứng dụng. Bạn mua qua App Store và thấy giá ở đó trước khi thanh toán. Việc tính tiền và hoàn tiền theo quy định của Apple. Gói đăng ký tự gia hạn cho tới khi bạn huỷ trong phần cài đặt tài khoản App Store. Nếu bạn đã mua Plus hoặc Pro trước đây, xEdge coi đó là gói Không quảng cáo khi App Store còn ghi nhận bạn sở hữu gói đó.",
          "**Mô hình AI.** xEdge dùng mô hình của Apple có sẵn trong máy. Mô hình này cần iOS 26 trở lên, đã bật Apple Intelligence và dùng ngôn ngữ được hỗ trợ. Gói giọng nói bạn có thể tải từ Hugging Face giữ giấy phép riêng của chúng.",
          "**Nội dung do AI tạo.** Câu trả lời, bản tóm tắt, bản dịch, bản chép lời, báo cáo và ảnh có thể do AI tạo. Chúng có thể sai, thiếu hoặc đã cũ. Hãy kiểm tra thông tin quan trọng. xEdge không phải lời khuyên chuyên môn, như y tế, pháp lý hay tài chính.",
          "**Việc bạn nhờ làm.** Khi bạn yêu cầu, trợ lý có thể thêm ghi chú, việc cần làm, nhắc việc và sự kiện lịch. Theo mặc định, trợ lý hỏi bạn trước khi làm việc tác động ra ngoài ứng dụng, ví dụ thêm sự kiện lịch hoặc soạn email.",
          "**Dịch vụ bạn kết nối.** Google Drive, Gmail, Microsoft 365 và Dropbox tuân theo điều khoản của chính các bên đó (xem [Công cụ và dịch vụ của bên khác](#third-party)).",
          "**Bản 1.x và bản thử trên Android.** Các bản này tải mô hình AI mở (ví dụ Gemma của Google) từ Hugging Face; mỗi mô hình giữ giấy phép riêng, ghi trong ứng dụng. Chúng cũng dùng được Agent Skills (từ GitHub) và máy chủ MCP do người khác làm. Chỉ thêm những gì bạn tin cậy: nội dung và kết quả của chúng được đưa cho mô hình AI và có thể ảnh hưởng tới câu trả lời. xEdge chỉ đọc phần chữ của kỹ năng, không bao giờ chạy code trong đó. Trên Android, giao dịch mua đi qua Google Play và theo quy định của Google Play.",
          "Điều khoản sử dụng chuẩn của Apple ([EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)) cũng áp dụng cho bản iPhone và iPad.",
        ],
      },
      {
        id: "your-data",
        title: "Tệp và nội dung của bạn",
        blocks: [
          "Mã nguồn, tệp và nội dung khác của bạn vẫn là của bạn. Chúng tôi không đòi quyền gì đối với chúng.",
          "[Chính sách quyền riêng tư](/vi/privacy/) ghi rõ mỗi ứng dụng đọc, lưu hay gửi những gì.",
        ],
      },
      {
        id: "files",
        title: "Ứng dụng thay đổi hoặc xoá tệp",
        blocks: [
          "Một số ứng dụng có thể tác động lên tệp của bạn hoặc chạy lệnh thay bạn.",
          "Bạn là người quyết định ứng dụng làm gì: hãy xem kỹ những gì ứng dụng hiển thị trước khi xác nhận. Hãy sao lưu những thứ bạn không thể để mất. Chúng tôi không chịu trách nhiệm về dữ liệu bị mất do thao tác mà bạn đã xác nhận.",
        ],
      },
      {
        id: "acceptable-use",
        title: "Sử dụng hợp lệ",
        blocks: [
          {
            list: [
              "Không dùng ứng dụng để vi phạm pháp luật hoặc gây hại cho người khác.",
              "Không tìm cách phá hoại, làm quá tải hoặc truy cập trái phép các dịch vụ trực tuyến của chúng tôi.",
              "Không dùng dịch vụ của chúng tôi để gửi thư rác hoặc mã độc.",
            ],
          },
          "Chúng tôi có thể tạm khoá tài khoản vi phạm các điều trên.",
        ],
      },
      {
        id: "third-party",
        title: "Công cụ và dịch vụ của bên khác",
        blocks: [
          "Các ứng dụng có thể làm việc với công cụ và dịch vụ của công ty khác, như coding agent, GitHub, Docker, Google Drive hay Hugging Face. Việc bạn dùng chúng tuân theo điều khoản của chính các bên đó, và chúng tôi không chịu trách nhiệm về chúng.",
        ],
      },
      {
        id: "warranty",
        title: "Không bảo hành",
        blocks: [
          "Ứng dụng được cung cấp \"nguyên trạng\" và \"theo khả năng sẵn có\", không kèm bất kỳ bảo hành nào, dù rõ ràng hay ngụ ý, kể cả bảo hành về tính phù hợp cho một mục đích cụ thể và về việc không vi phạm quyền của bên khác. Các bản xem trước có thể có lỗi và có thể thay đổi mà không báo trước.",
          "Một số luật không cho phép loại trừ như vậy. Khi đó, các loại trừ này chỉ áp dụng trong phạm vi luật cho phép.",
        ],
      },
      {
        id: "liability",
        title: "Giới hạn trách nhiệm",
        blocks: [
          "Trong phạm vi luật cho phép, xDev không chịu trách nhiệm về thiệt hại gián tiếp, ngẫu nhiên hay hệ quả, hoặc về mất dữ liệu, lợi nhuận hay cơ hội kinh doanh, phát sinh từ việc sử dụng hoặc không sử dụng được ứng dụng.",
          "Tổng trách nhiệm của chúng tôi cho mọi khiếu nại về một ứng dụng không vượt quá số tiền bạn đã trả cho chúng tôi cho ứng dụng đó trong 12 tháng trước khi khiếu nại.",
        ],
      },
      {
        id: "changes",
        title: "Thay đổi",
        blocks: [
          "Chúng tôi có thể thay đổi, bổ sung hoặc ngừng một ứng dụng hay tính năng. Chúng tôi cũng có thể thay đổi điều khoản này. Bản mới được đăng trên trang này kèm ngày hiệu lực mới. Nếu bạn tiếp tục dùng ứng dụng sau ngày đó, bạn chấp nhận điều khoản mới.",
        ],
      },
      {
        id: "ending",
        title: "Chấm dứt",
        blocks: [
          "Bạn có thể dừng bất cứ lúc nào bằng cách gỡ ứng dụng và xoá tài khoản. Quyền sử dụng của bạn chấm dứt nếu bạn vi phạm điều khoản này. Các mục về bảo hành và trách nhiệm vẫn có hiệu lực sau khi điều khoản chấm dứt.",
        ],
      },
      {
        id: "contact",
        title: "Liên hệ",
        blocks: [
          "Câu hỏi về điều khoản này: [duy@xdev.asia](mailto:duy@xdev.asia), hoặc mở issue tại [github.com/xdev-asia](https://github.com/xdev-asia).",
          "Điều khoản này có bản tiếng Anh và tiếng Việt. Nếu hai bản khác nhau, bản tiếng Anh được áp dụng.",
        ],
      },
    ],
  },

  privacy: {
    title: "Chính sách quyền riêng tư",
    stamp: `Mọi ứng dụng, trang web và dịch vụ của xDev · ${UPDATED}`,
    summary:
      "Chúng tôi không bán dữ liệu. Các công cụ cho lập trình viên chạy trên thiết bị của bạn, không quảng cáo, không analytics. Hungi lưu tài khoản và tiến độ học trên máy chủ của chúng tôi, có thống kê và báo lỗi Firebase (tắt được trong ứng dụng), và bản miễn phí có quảng cáo; mục Hungi bên dưới ghi rõ từng thứ. xEdge chạy AI ngay trên máy bạn và giữ cuộc trò chuyện, tài liệu, bản ghi âm của bạn ở đó; xEdge có thống kê và báo lỗi Firebase (tắt được trong ứng dụng), và gói miễn phí có quảng cáo. Hungi Words và Hungi Kanji giữ tiến độ chơi trên điện thoại của bạn, không cần tài khoản, không analytics, và có quảng cáo.",
    sections: [
      {
        id: "scope",
        title: "Chúng tôi là ai và phạm vi áp dụng",
        blocks: [
          "Chính sách này là của xDev (\"chúng tôi\"). Nó áp dụng cho mọi ứng dụng, trang web và dịch vụ trực tuyến do chúng tôi phát hành và có dẫn tới trang này. Mỗi sản phẩm có một mục riêng bên dưới, vì mỗi sản phẩm xử lý dữ liệu khác nhau.",
          "Trước khi phát hành ứng dụng mới, chúng tôi bổ sung mục của nó vào đây.",
        ],
      },
      {
        id: "all-apps",
        title: "Điều đúng với mọi ứng dụng",
        blocks: [
          {
            list: [
              "Chúng tôi không bán hay cho thuê dữ liệu cá nhân.",
              "Không quảng cáo, không mã định danh quảng cáo và không analytics, trừ Hungi, xEdge, Hungi Words và Hungi Kanji (xem mục của từng ứng dụng).",
              "Tệp và mã nguồn của bạn được xử lý trên thiết bị của bạn. Chúng tôi không nhận được chúng.",
            ],
          },
        ],
      },
      {
        id: "account",
        title: "Tài khoản xDev",
        blocks: [
          "Nếu bạn tạo tài khoản xDev, chúng tôi lưu:",
          {
            list: [
              "tên, địa chỉ email và URL ảnh đại diện của bạn;",
              "mã tài khoản của bạn tại GitHub hoặc Google, nếu bạn đăng nhập bằng các dịch vụ đó;",
              "các phiên đăng nhập của bạn: địa chỉ IP, user agent của trình duyệt, và tên thiết bị đối với phiên trên máy tính.",
            ],
          },
          "Chúng tôi dùng dữ liệu này để bạn đăng nhập và để hiển thị các phiên của bạn. Phiên bị xoá khi hết hạn hoặc khi bạn đăng xuất. Mọi thứ bị xoá khi bạn xoá tài khoản.",
          "Dịch vụ chạy trên Cloudflare; Cloudflare xử lý dữ liệu này thay chúng tôi với vai trò nhà cung cấp hạ tầng. Trang tài khoản dùng cookie để giữ bạn đăng nhập, và ghi nhớ ngôn ngữ bạn chọn trong trình duyệt.",
        ],
      },
      {
        id: "sayitok",
        title: "Hungi (iOS, Android)",
        blocks: [
          "Hungi lưu trên máy chủ của chúng tôi:",
          {
            list: [
              "**Tài khoản:** mã người dùng xDev, email và tên hiển thị do Apple hoặc Google cung cấp khi bạn đăng nhập.",
              "**Học tập:** cách xưng hô, mục tiêu, ngôn ngữ đang học, kết quả bài kiểm tra, tiến độ bài học, từ vựng, điểm và huy hiệu.",
              "**Hội thoại với AI:** chữ của câu bạn nói (sau khi được nhận dạng) và câu trả lời, để gia sư và cố vấn hiểu ngữ cảnh.",
              "**Mức dùng AI:** số lần gọi AI theo từng tính năng, thời gian xử lý và số token, gắn với tài khoản để tính giới hạn mỗi ngày. Phần này không lưu nội dung câu hỏi hay câu trả lời.",
              "**Gói đăng ký (iPhone):** mã giao dịch Apple, loại gói và ngày hết hạn. Chúng tôi không nhận số thẻ hay thông tin thanh toán.",
            ],
          },
          "Ứng dụng lưu thời điểm và phiên bản điều khoản bạn đã đồng ý.",
          "**Giọng nói.** Trên iPhone, giọng nói được nhận dạng bằng công cụ của Apple: ngay trên máy khi máy hỗ trợ ngôn ngữ đó, nếu không thì qua máy chủ của Apple theo chính sách của Apple. Trên Android, ứng dụng dùng dịch vụ nhận dạng giọng nói có sẵn của điện thoại (thường do Google cung cấp), dịch vụ đó xử lý âm thanh theo chính sách của nhà cung cấp. Ứng dụng không gửi bản ghi âm lên máy chủ của chúng tôi, chỉ gửi phần chữ khi cần chấm điểm hoặc trò chuyện với AI.",
          "**Camera, ảnh và dịch.** Tính năng \"Chụp chữ để học\" nhận chữ trong ảnh ngay trên điện thoại (Vision của Apple hoặc ML Kit của Google). Ảnh không được lưu và không gửi lên máy chủ; ứng dụng chỉ xin quyền camera khi bạn bấm chụp. Tính năng dịch dùng bộ dịch có sẵn trên điện thoại (Apple Translation hoặc ML Kit) khi có, chạy không cần mạng. Khi điện thoại chưa dịch được, phần chữ cần dịch (không kèm giọng nói hay ảnh) được gửi qua máy chủ AI của xDev tới nhà cung cấp mô hình ngôn ngữ để dịch; câu ngắn (tối đa 160 ký tự) và bản dịch của nó được lưu lại để dùng chung, không gắn với tài khoản của bạn.",
          "**AI.** Khi có thể, AI chạy ngay trên máy. Khi cần AI mạnh hơn, phần chữ của câu hỏi được gửi qua máy chủ AI của xDev tới nhà cung cấp mô hình ngôn ngữ để tạo câu trả lời.",
          "**Học theo thói quen.** Ứng dụng tự học trên máy giờ bạn hay học và độ dài bài bạn hay học xong, để chọn giờ nhắc học và gợi ý số phút. Chỉ các con số tổng hợp (số lần học theo giờ và theo thứ, nhắc học có được làm theo không, tổng số phút) được lưu mã hoá trên máy và đồng bộ lên máy chủ của chúng tôi để dùng chung giữa các máy của bạn; không gửi nội dung bài, giọng nói hay mốc thời gian từng lần học. Mục này bật sẵn; tắt trong Tôi → Cài đặt → Học theo thói quen của tôi thì dữ liệu này bị xoá trên máy và trên máy chủ.",
          "**Thống kê và báo lỗi (iOS, Android).** Firebase (Google) thu thống kê sử dụng ẩn danh (tên thao tác như mở bài, xong bài, kèm vài con số, và lựa chọn lúc bắt đầu như ngôn ngữ muốn học hay bạn biết đến ứng dụng qua đâu) và báo lỗi khi ứng dụng gặp sự cố; chúng tôi chỉ gửi mã người dùng nội bộ, không gửi email, tên, giọng nói hay bài làm. Mục này bật sẵn; bạn tắt bất cứ lúc nào trong ứng dụng: Tôi → Cài đặt → Gửi báo lỗi và thống kê.",
          "**Quảng cáo (bản miễn phí, iPhone và Android).** Google AdMob hiển thị quảng cáo ở bản miễn phí. Trên iPhone, quảng cáo cá nhân hoá chỉ dùng khi bạn cho phép theo dõi trong hộp thoại của iOS, tắt được trong Cài đặt → Quyền riêng tư & Bảo mật → Theo dõi. Trên Android, ứng dụng luôn yêu cầu quảng cáo không cá nhân hoá; AdMob vẫn nhận mã quảng cáo của máy, vị trí ước lượng theo địa chỉ IP và thông tin thiết bị để hiển thị quảng cáo, giới hạn tần suất và chống gian lận, theo chính sách của Google. Người dùng Plus không thấy quảng cáo.",
          "Máy chủ của Hungi chạy trên máy chủ của chúng tôi, truy cập qua Cloudflare. Dữ liệu chỉ được chia sẻ với các nhà cung cấp dịch vụ nêu trên, trong phạm vi cần để vận hành ứng dụng.",
          "**Xoá dữ liệu.** Trong ứng dụng: Tôi → Cài đặt → Xoá tài khoản. Không cần ứng dụng: xem trang [Xoá tài khoản Hungi](/vi/delete-account/). Mọi dữ liệu trên đều bị xoá khỏi máy chủ khi tài khoản bị xoá.",
        ],
      },
      {
        id: "xedge",
        title: "xEdge (iPhone, iPad)",
        blocks: [
          "Mục này áp dụng cho xEdge 2.0 trở lên trên iPhone và iPad. xEdge trả lời bằng mô hình của Apple có sẵn trong máy, nên bạn không phải tải mô hình trò chuyện và không cần tài khoản xEdge. Cuộc trò chuyện, tài liệu, ảnh và bản ghi âm được xử lý trên máy bạn; xDev không nhận chúng. Với xEdge 1.x và bản thử trên Android, xem mục [xEdge 1.x](#xedge-1).",
          "**Những gì nằm trong ứng dụng trên máy bạn**",
          {
            list: [
              "**Nội dung của bạn:** cuộc trò chuyện, ghi chú, việc cần làm, nhắc việc, sổ theo dõi, báo cáo, phần chữ của tài liệu và email bạn thêm, bản quét và ảnh bạn lưu, bản ghi âm và lời chép, địa chỉ đã lưu, và những điều bạn cho trợ lý ghi nhớ.",
              "**Ghi âm:** xEdge chỉ ghi khi bạn bắt đầu ghi; bản đang ghi vẫn chạy khi khoá màn hình cho tới khi bạn dừng. Việc chép lời, tách người nói và tóm tắt diễn ra trên máy. Âm thanh nằm trong ứng dụng cho tới khi bạn xoá; bạn có thể xoá âm thanh và giữ lại chữ. xEdge không ghi âm cuộc gọi. Câu hỏi bằng giọng nói trong trò chuyện được đổi thành chữ, sau đó âm thanh bị xoá.",
              "**Spotlight:** để bạn tìm được mục đã lưu từ Màn hình chính, xEdge đưa cho iOS tiêu đề và dòng đầu của tóm tắt, dùng cho chỉ mục tìm kiếm trên máy. Mục được nhận ra là giấy tờ tuỳ thân và mã bạn quét không được đưa vào. Bật Khoá ứng dụng sẽ gỡ các mục này.",
              "**Xoá:** xoá cuộc trò chuyện, tài liệu hoặc bản ghi âm là gỡ nó khỏi ứng dụng. Xoá ứng dụng là xoá nội dung ứng dụng giữ trên máy. Bản sao lưu, tệp bạn đã xuất, và những gì bạn đã lưu vào Ảnh, Lịch hoặc Danh bạ vẫn còn ở đó cho tới khi bạn tự xoá.",
              "**Sao lưu của máy:** nếu bạn sao lưu máy vào iCloud hoặc máy tính, bản sao lưu đó có thể chứa dữ liệu của xEdge, kể cả mã đăng nhập của các tài khoản bạn đã kết nối. xEdge đánh dấu để âm thanh ghi âm đã lưu và gói giọng nói không nằm trong đó.",
            ],
          },
          "**Quyền truy cập** được xin khi bạn dùng tính năng cần tới nó: micro, nhận dạng giọng nói, camera, ảnh (Dọn ảnh xem thư viện ảnh ngay trên máy), lịch, danh bạ (để lưu liên hệ mà bạn xác nhận), thông báo và Face ID. Riêng hộp hỏi quyền theo dõi hiện ở lần đầu bạn mở ứng dụng, nếu bạn dùng gói miễn phí.",
          "**Sao lưu của xEdge (tuỳ chọn).** Với gói Không quảng cáo, bạn có thể sao lưu vào iCloud Drive của chính mình, hoặc ra một tệp lưu ở nơi bạn chọn. Khôi phục thì miễn phí. Bản sao lưu được mã hoá trên máy bằng mật khẩu bạn đặt, và xDev không nhận nó. Trong đó có cuộc trò chuyện, ghi chú, việc cần làm, nhắc việc, sổ theo dõi, trí nhớ và lịch chạy của trợ lý, cùng vài cài đặt, kể cả địa chỉ nhà và nơi làm việc đã lưu. Trong đó không có bản ghi âm, bản quét, tài liệu, báo cáo, ảnh, đăng nhập tài khoản hay giao dịch mua. Mật khẩu chỉ được giữ trong Keychain của máy này khi bạn bật tự động sao lưu; tắt tự động sao lưu là xoá mật khẩu đó. Không có mật khẩu thì không mở được bản sao lưu. Tệp nằm trong thư mục xEdge trên iCloud Drive của bạn cho tới khi bạn xoá; Apple lưu trữ nó theo chính sách của Apple.",
          "**xEdge kết nối mạng trong các trường hợp sau:**",
          {
            list: [
              "**Gói giọng nói, chỉ khi bạn tải:** tệp chép lời Whisper và tệp tách người nói tải từ Hugging Face. Gói ngôn ngữ cho giọng nói và dịch tải từ Apple. Không gửi nội dung nào của bạn.",
              "**Tài khoản bạn kết nối, tắt cho tới khi bạn kết nối:** Google Drive và Gmail, Microsoft 365 (OneDrive, Outlook) và Dropbox. Bạn đăng nhập trên trang của chính nhà cung cấp. xEdge liệt kê, tìm tệp hoặc email của bạn và tải những cái bạn chọn thẳng về máy; ứng dụng không sửa hay xoá gì trong các tài khoản này. Từ bạn tìm ở đó được gửi tới nhà cung cấp đó. Mã đăng nhập nằm trong bộ nhớ của ứng dụng và không gửi cho chúng tôi. Đăng xuất trong xEdge là xoá mã đăng nhập khỏi máy; muốn thu hồi hẳn quyền, hãy gỡ xEdge trong phần cài đặt tài khoản ở nhà cung cấp đó.",
              "**Trang web bạn yêu cầu:** khi bạn đưa link cho công cụ viết, hoặc bật Đọc trang web cho trợ lý (mặc định tắt) rồi đưa link, xEdge tải trang đó trực tiếp từ website của nó. Website thấy yêu cầu và địa chỉ IP của bạn như với mọi trình duyệt; xEdge không gửi kèm cookie hay dữ liệu tài khoản.",
              "**Tỷ giá:** khi bạn nhờ đổi tiền, xEdge tải bảng tỷ giá trong ngày từ Frankfurter (api.frankfurter.dev). Số tiền và loại tiền bạn hỏi không được gửi đi.",
              "**Cấu hình và cập nhật:** khi bạn mở hoặc quay lại ứng dụng, ứng dụng có thể tải hai tệp cấu hình nhỏ từ xdev.asia và hỏi App Store phiên bản mới nhất, chỉ gửi mã quốc gia của vùng bạn đặt trên máy. xdev.asia đặt trên GitHub Pages, nên GitHub nhận địa chỉ IP của bạn.",
              "**Bản đồ, cuộc gọi và tin nhắn bạn yêu cầu:** xEdge mở Google Maps hoặc Apple Maps với địa điểm đó, hoặc mở Điện thoại, Tin nhắn, Mail với nội dung điền sẵn. Ứng dụng được mở xử lý thông tin theo chính sách của nó.",
              "**Tạo ảnh:** tính năng này mở Image Playground của Apple. Apple, và nhà cung cấp khác nếu bạn chọn kiểu ảnh của họ ở đó, xử lý mô tả của bạn theo chính sách riêng.",
              "**Quảng cáo, chỉ ở gói miễn phí:** Google AdMob hiện banner ở màn Hôm nay (ở bản 2.0 là màn chính) và các màn danh sách, thỉnh thoảng một quảng cáo toàn màn hình sau khi xong một nhiệm vụ, báo cáo hoặc ảnh, và quảng cáo có thưởng mà bạn tự chọn xem. Trong cuộc trò chuyện không có quảng cáo. Để hiện quảng cáo, giới hạn số lần hiện và chống gian lận, AdMob nhận mã định danh thiết bị (ví dụ mã định danh quảng cáo, nếu bạn cho phép theo dõi), vị trí gần đúng suy từ địa chỉ IP và các tương tác của bạn với quảng cáo, theo [chính sách của Google](https://policies.google.com/technologies/partner-sites). Quảng cáo chỉ được cá nhân hoá khi bạn cho phép: trong hộp hỏi quyền theo dõi (đổi lại trong Cài đặt → Quyền riêng tư & Bảo mật → Theo dõi) và, ở nơi luật yêu cầu, trong hộp đồng ý của Google. Nếu không, xEdge chỉ yêu cầu quảng cáo không cá nhân hoá, hoặc không hiện quảng cáo ở nơi bắt buộc phải có đồng ý. Cuộc trò chuyện, tài liệu, ảnh và bản ghi âm của bạn không được dùng cho quảng cáo. Ở gói Không quảng cáo, xEdge không tải quảng cáo và không khởi động phần mềm quảng cáo.",
              "**Mua hàng:** gói Không quảng cáo, theo tháng hoặc mua một lần, được mua qua App Store. Apple xử lý thanh toán theo chính sách của Apple. xEdge kiểm tra giao dịch với App Store ngay trên máy; xDev không nhận thông tin thanh toán. Phần thống kê bên dưới có đếm lúc bắt đầu mua, lúc mua xong và sản phẩm nào.",
            ],
          },
          "**Dữ liệu người dùng Google.** xEdge chỉ dùng dữ liệu từ Google API để hiện tệp và thư của bạn và trả lời câu hỏi của bạn trên máy. Ứng dụng không dùng dữ liệu này cho quảng cáo, không bán hay chuyển cho bên khác, và không dùng để huấn luyện mô hình AI. Việc xEdge sử dụng và chuyển thông tin nhận từ Google API tuân thủ [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), bao gồm các yêu cầu Limited Use.",
          "**Thống kê, hiệu năng và báo lỗi.** Firebase (Google) nhận:",
          {
            list: [
              "thống kê sử dụng: màn hình đã mở, tính năng đã dùng, tốc độ và mã lỗi của mô hình AI và mô hình giọng nói, việc mua hàng như mô tả ở trên, mức bộ nhớ của máy và ngôn ngữ ứng dụng;",
              "số đo thời gian (Firebase Performance Monitoring), ví dụ thời gian mở ứng dụng. Ở các bản trước 2.1, số đo này còn gồm địa chỉ của các yêu cầu mạng mà ứng dụng gửi, trừ phần sau dấu \"?\". Đó có thể là địa chỉ trang web bạn nhờ xEdge đọc, mã của một tệp hoặc email trong tài khoản bạn đã kết nối, hoặc từ bạn tìm trong OneDrive. Từ bản 2.1, phần này được tắt;",
              "báo cáo sự cố gồm thông tin kỹ thuật về lỗi và về máy (Firebase Crashlytics).",
            ],
          },
          "xEdge không đưa nội dung cuộc trò chuyện, tài liệu, ghi chú, ảnh hay bản ghi âm vào các thống kê này, và không gửi tên, địa chỉ email hay mã tài khoản. Firebase gán cho bản cài đặt một mã ngẫu nhiên riêng, và Google suy ra vị trí chung từ địa chỉ IP. Chúng tôi không dùng dữ liệu này cho quảng cáo hay để theo dõi bạn. Mặc định bật; tắt bất cứ lúc nào trong Cài đặt → Mạng và riêng tư → Gửi số liệu sử dụng ẩn danh và Gửi báo cáo lỗi ẩn danh.",
        ],
      },
      {
        id: "xedge-1",
        title: "xEdge 1.x (iPhone, iPad, Android)",
        blocks: [
          "Mục này áp dụng cho xEdge 1.x trên iPhone, iPad và bản thử trên Android. Trên iPhone và iPad, bản 2.0 trở lên được mô tả ở mục [xEdge (iPhone, iPad)](#xedge).",
          "xEdge chạy mô hình AI ngay trên điện thoại của bạn. xDev không có máy chủ cho xEdge và không nhận dữ liệu nào của bạn.",
          {
            list: [
              "**Chỉ nằm trên điện thoại:** cuộc trò chuyện, câu hỏi bằng giọng nói, ảnh, tài liệu và email bạn thêm, ghi chú, việc cần làm, nhắc việc, và sự kiện lịch mà ứng dụng đọc hoặc thêm. Xoá cuộc trò chuyện, tài liệu hoặc xoá ứng dụng là xoá chúng.",
              "**Quyền truy cập** chỉ được xin khi bạn dùng tính năng tương ứng: micro, camera và ảnh, lịch, nhận dạng giọng nói (trên máy) và thông báo.",
            ],
          },
          "xEdge chỉ kết nối mạng trong các trường hợp sau:",
          {
            list: [
              "**Tải mô hình:** tệp mô hình từ Hugging Face. Không gửi dữ liệu nào của bạn.",
              "**Nguồn đám mây, tắt cho tới khi bạn kết nối:** Google Drive và Gmail, Microsoft 365 (OneDrive, Outlook) và Dropbox, chỉ với quyền đọc. Ứng dụng đăng nhập tài khoản của bạn bằng OAuth, liệt kê tệp hoặc thư và tải những cái bạn chọn thẳng về điện thoại. Mã đăng nhập nằm trong bộ nhớ của ứng dụng trên điện thoại và không bao giờ gửi cho chúng tôi.",
              "**Agent Skills:** đọc tệp SKILL.md công khai trên GitHub.",
              "**Tìm kiếm web qua MCP, tắt cho tới khi bạn bật:** nội dung agent gửi cho tool, ví dụ câu tìm kiếm, được gửi tới máy chủ bạn đã bật (ví dụ Exa), theo chính sách của nhà cung cấp đó.",
              "**Đọc trang web, tắt cho tới khi bạn bật:** khi agent đọc link bạn đưa (trang web hoặc nguồn tin RSS), xEdge tải trang đó trực tiếp từ website của nó. Website thấy yêu cầu và địa chỉ IP của bạn như với mọi trình duyệt; xEdge không gửi kèm tài khoản hay dữ liệu cá nhân nào khác.",
              "**Quảng cáo, chỉ ở gói miễn phí:** gói miễn phí hiện một banner quảng cáo ở Trang chủ và quảng cáo có thưởng mà bạn tự chọn xem, do Google AdMob cung cấp. Để hiện quảng cáo, giới hạn số lần hiện và chống gian lận, AdMob nhận mã định danh thiết bị (ví dụ mã định danh quảng cáo), vị trí gần đúng suy từ địa chỉ IP và các tương tác của bạn với quảng cáo, theo [chính sách của Google](https://policies.google.com/technologies/partner-sites). Quảng cáo chỉ được cá nhân hoá khi bạn cho phép: trong hộp hỏi quyền theo dõi trên iPhone (đổi lại trong Cài đặt → Quyền riêng tư & Bảo mật → Theo dõi) và, ở nơi luật yêu cầu, trong hộp đồng ý của Google; nếu không, xEdge chỉ yêu cầu quảng cáo không cá nhân hoá. Cuộc trò chuyện, tài liệu và ảnh của bạn không bao giờ được dùng cho quảng cáo. Ở gói Plus và Pro, xEdge không tải quảng cáo và không khởi động phần mềm quảng cáo.",
              "**Mua hàng:** gói Plus và Pro được mua qua App Store hoặc Google Play. Apple hoặc Google xử lý thanh toán theo chính sách của họ. xEdge kiểm tra giao dịch của bạn với cửa hàng ngay trên điện thoại để mở gói; xDev không nhận thông tin thanh toán và không lưu lịch sử mua hàng của bạn.",
              "**Mô hình đám mây, tắt cho tới khi bạn thêm:** bạn có thể thêm máy chủ tương thích OpenAI của riêng mình bằng cách nhập URL và khoá API. Khi bạn trò chuyện với một mô hình trên máy chủ đó, tin nhắn của bạn được gửi tới máy chủ đó, theo chính sách của bên vận hành nó, và ứng dụng hiện một dải thông báo cho biết điều này. Khoá API nằm trong bộ nhớ của ứng dụng trên điện thoại và chỉ được gửi tới đúng máy chủ đó. xEdge không kèm sẵn mô hình đám mây hay khoá nào.",
            ],
          },
          "**Dữ liệu người dùng Google.** xEdge chỉ dùng dữ liệu từ Google API để hiện tệp và thư của bạn và trả lời câu hỏi của bạn trên điện thoại. Ứng dụng không dùng dữ liệu này cho quảng cáo, không bán hay chuyển cho bên khác, và không dùng để huấn luyện mô hình AI. Việc xEdge sử dụng và chuyển thông tin nhận từ Google API tuân thủ [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), bao gồm các yêu cầu Limited Use.",
          "**Thống kê, hiệu năng và báo lỗi (iOS, Android).** Firebase (Google) nhận thống kê sử dụng ẩn danh (màn hình đã mở, tính năng đã dùng, mô hình có sẵn nào bạn dùng, thời gian nạp, tốc độ và mã lỗi của mô hình, cùng mức RAM của máy và ngôn ngữ ứng dụng), số đo thời gian (Firebase Performance Monitoring) và báo cáo sự cố gồm thông tin kỹ thuật về lỗi và về máy (Firebase Crashlytics). Trên iPhone và iPad, số đo thời gian còn có thể gồm địa chỉ của các yêu cầu mạng mà ứng dụng gửi, trừ phần sau dấu \"?\": ví dụ trang web bạn nhờ xEdge đọc, mã của một tệp hoặc email trong tài khoản bạn đã kết nối, hoặc từ bạn tìm trong OneDrive. xEdge không đưa cuộc trò chuyện, câu lệnh, tài liệu, ghi chú hay ảnh của bạn vào dữ liệu này, và không gửi tên, email hay mã tài khoản. Firebase nhận diện bản cài đặt bằng một mã ngẫu nhiên riêng; dữ liệu này không gắn với bạn, không dùng cho quảng cáo và không dùng để theo dõi bạn. Mã định danh quảng cáo chỉ được dùng cho quảng cáo ở gói miễn phí, như mô tả ở trên. Mặc định bật; tắt bất cứ lúc nào trong ứng dụng: Cài đặt → Quyền riêng tư → Gửi số liệu sử dụng ẩn danh và Gửi báo cáo lỗi ẩn danh.",
          "**Cấu hình ứng dụng.** Bản Android tải cấu hình từ Firebase Remote Config, tối đa 12 giờ một lần.",
        ],
      },
      {
        id: "hungi-words",
        title: "Hungi Words (iOS)",
        blocks: [
          "Hungi Words là game học từ vựng tiếng Anh, tiếng Nhật và tiếng Trung. Game không cần tài khoản và chơi được khi không có mạng. xDev không có máy chủ cho game này và không nhận dữ liệu nào của bạn.",
          {
            list: [
              "**Chỉ nằm trên điện thoại:** các màn đã xong, điểm, sao, số gợi ý, các từ đã gặp và ngày nên ôn lại, các chuyện đã đọc và số ngày học liên tiếp của bạn. Xoá ứng dụng là xoá chúng.",
              "**Phát âm** dùng giọng đọc có sẵn trên điện thoại.",
              "**Micro** chỉ được dùng trong phần Luyện nói (iOS 26 trở lên), sau khi bạn cho phép và chạm nút micro. Bộ nhận giọng nói của Apple nghe từ bạn đọc ngay trên iPhone. Game không lưu tiếng của bạn và không gửi đi đâu. Nếu iPhone chưa có bộ nhận giọng nói cho thứ tiếng đó, máy tải về từ Apple sau khi bạn bấm Tải về. Bạn có thể tắt micro bất cứ lúc nào trong Cài đặt; các phần khác của game vẫn chạy bình thường.",
              "**Quảng cáo:** Google AdMob hiện quảng cáo toàn màn hình giữa một số màn và sau một số lượt nghe, lượt nói hoặc chuyện, cùng quảng cáo có thưởng mà bạn tự chọn xem để nhận gợi ý hoặc tim, mở sớm một chuyện, hay giữ số ngày học liên tiếp. Để hiện quảng cáo, giới hạn số lần hiện, đo lường và chống gian lận, AdMob nhận mã định danh thiết bị (ví dụ mã định danh quảng cáo), vị trí gần đúng suy từ địa chỉ IP, các tương tác của bạn với quảng cáo, và dữ liệu kỹ thuật về phần mềm quảng cáo như tốc độ và sự cố, theo [chính sách của Google](https://policies.google.com/technologies/partner-sites). Quảng cáo chỉ được cá nhân hoá khi bạn cho phép: trong hộp hỏi quyền theo dõi trên iPhone (đổi lại trong Cài đặt → Quyền riêng tư & Bảo mật → Theo dõi) và, ở nơi luật yêu cầu, trong hộp đồng ý của Google; nếu không, game chỉ yêu cầu quảng cáo không cá nhân hoá.",
            ],
          },
          "Game không có analytics riêng và không có mục mua trong ứng dụng.",
        ],
      },
      {
        id: "hungi-kanji",
        title: "Hungi Kanji (iOS)",
        blocks: [
          "Hungi Kanji là game ghép từ tiếng Nhật và tiếng Trung. Game không cần tài khoản và chơi được khi không có mạng. xDev không có máy chủ cho game này và không nhận dữ liệu nào của bạn.",
          {
            list: [
              "**Chỉ nằm trên điện thoại:** các màn đã xong, màn đang chơi, sao, số gợi ý và các lựa chọn của bạn. Xoá ứng dụng là xoá chúng.",
              "**Phát âm** dùng giọng đọc có sẵn trên điện thoại.",
              "**Quảng cáo:** Google AdMob hiện quảng cáo toàn màn hình giữa một số màn, và quảng cáo có thưởng mà bạn tự chọn xem để nhận gợi ý. Để hiện quảng cáo, giới hạn số lần hiện, đo lường và chống gian lận, AdMob nhận mã định danh thiết bị (ví dụ mã định danh quảng cáo), vị trí gần đúng suy từ địa chỉ IP, các tương tác của bạn với quảng cáo, và dữ liệu kỹ thuật về phần mềm quảng cáo như tốc độ và sự cố, theo [chính sách của Google](https://policies.google.com/technologies/partner-sites). Quảng cáo chỉ được cá nhân hoá khi bạn cho phép: trong hộp hỏi quyền theo dõi trên iPhone (đổi lại trong Cài đặt → Quyền riêng tư & Bảo mật → Theo dõi) và, ở nơi luật yêu cầu, trong hộp đồng ý của Google; nếu không, game chỉ yêu cầu quảng cáo không cá nhân hoá.",
            ],
          },
          "Game không có analytics riêng và không có mục mua trong ứng dụng.",
        ],
      },
      {
        id: "websites",
        title: "Trang web này",
        blocks: [
          "Ngoài phần quảng cáo và thống kê ở một trang, nêu ngay dưới đây, xdev.asia không đặt cookie và không chạy analytics. Trang được đặt trên GitHub Pages; như mọi máy chủ web, GitHub nhận địa chỉ IP của bạn khi trình duyệt tải trang, theo [tuyên bố quyền riêng tư của GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).",
          "**Quảng cáo ở một trang.** Trang [Lộ trình tự học LLM, RAG và Agent](/vi/ai-research/lo-trinh-llm-rag-agent/) tải Google AdSense. Ở trang đó, Google và các đối tác của Google nhận địa chỉ IP của bạn và dùng cookie để hiển thị và đo lường quảng cáo, kể cả quảng cáo dựa trên những lần bạn đã ghé trang này và các trang web khác. Bạn có thể tắt quảng cáo cá nhân hoá trong [Cài đặt quảng cáo của Google](https://www.google.com/settings/ads), và Google giải thích [cách Google dùng thông tin từ các trang dùng dịch vụ của Google](https://policies.google.com/technologies/partner-sites). Không trang nào khác của xdev.asia tải quảng cáo.",
          "**Thống kê ở cùng trang đó.** Trang lộ trình cũng tải Firebase (Google): Google Analytics đếm lượt xem và cách người đọc dùng trang, còn Firebase Performance Monitoring đo tốc độ tải trang. Google nhận địa chỉ IP, loại trình duyệt và thiết bị của bạn, cùng những gì bạn làm trên trang; Google Analytics đặt cookie riêng và Firebase lưu một mã ngẫu nhiên trong trình duyệt của bạn. Tín hiệu Google (Google signals) và cá nhân hoá quảng cáo đã tắt cho phần thống kê này, và các việc thực hành bạn đánh dấu vẫn chỉ nằm trong trình duyệt, không được gửi đi. Nếu trình duyệt của bạn gửi Global Privacy Control hoặc Do Not Track, trang không tải Firebase. Google giải thích [cách Google dùng thông tin từ các trang dùng dịch vụ của Google](https://policies.google.com/technologies/partner-sites). Không trang nào khác của xdev.asia tải thống kê.",
        ],
      },
      {
        id: "support-data",
        title: "Khi bạn liên hệ với chúng tôi",
        blocks: [
          "Nếu bạn gửi email, chúng tôi giữ thư và địa chỉ của bạn trong thời gian cần để trả lời và theo dõi. Nếu bạn mở issue trên GitHub, issue đó công khai và tuyên bố quyền riêng tư của GitHub được áp dụng.",
        ],
      },
      {
        id: "rights",
        title: "Lựa chọn và quyền của bạn",
        blocks: [
          "Bạn có thể xem, sửa hoặc xoá tài khoản xDev trong ứng dụng. Bạn cũng có thể yêu cầu chúng tôi cung cấp bản sao dữ liệu chúng tôi có về bạn, hoặc yêu cầu sửa hay xoá, bằng cách viết tới [duy@xdev.asia](mailto:duy@xdev.asia).",
        ],
      },
      {
        id: "children",
        title: "Trẻ em",
        blocks: ["Các ứng dụng của chúng tôi dành cho người lớn: công cụ cho lập trình viên, Hungi, xEdge, Hungi Words và Hungi Kanji. Chúng không hướng tới trẻ em, và chúng tôi không cố ý thu thập dữ liệu của trẻ em dưới 13 tuổi."],
      },
      {
        id: "changes",
        title: "Thay đổi và liên hệ",
        blocks: [
          "Mọi thay đổi của chính sách này được đăng trên trang này kèm ngày hiệu lực mới.",
          "Câu hỏi về dữ liệu của bạn: [duy@xdev.asia](mailto:duy@xdev.asia).",
          "Chính sách này có bản tiếng Anh và tiếng Việt. Nếu hai bản khác nhau, bản tiếng Anh được áp dụng.",
        ],
      },
    ],
  },

  support: {
    title: "Hỗ trợ",
    stamp: "Trợ giúp cho các ứng dụng xDev",
    summary: "Cách nhanh nhất để liên hệ là mở issue trên GitHub trong kho của ứng dụng. Hãy cho chúng tôi biết phiên bản hệ điều hành và phiên bản ứng dụng.",
    sections: [
      {
        id: "contact",
        title: "Nhận trợ giúp",
        blocks: [
          {
            list: [
              "Hungi: [duy@xdev.asia](mailto:duy@xdev.asia). Xoá tài khoản: xem [Xoá tài khoản Hungi](/vi/delete-account/).",
              "xEdge: [duy@xdev.asia](mailto:duy@xdev.asia?subject=xEdge). Cuộc trò chuyện, tài liệu và bản ghi âm nằm trên máy bạn: xoá trong ứng dụng. Xoá ứng dụng là xoá những gì ứng dụng giữ trên máy, nhưng không xoá bản sao lưu, tệp bạn đã xuất, hay mục bạn đã lưu vào Ảnh, Lịch hoặc Danh bạ.",
              "Hungi Words: [duy@xdev.asia](mailto:duy@xdev.asia?subject=Hungi%20Words). Tiến độ chơi nằm trên điện thoại của bạn: xoá ứng dụng là xoá hết.",
              "Hungi Kanji: [duy@xdev.asia](mailto:duy@xdev.asia?subject=Hungi%20Kanji). Tiến độ chơi nằm trên điện thoại của bạn: xoá ứng dụng là xoá hết.",
              "xDev UI: [mở issue](https://github.com/xdev-asia/xdev-ui/issues)",
              "Tài khoản hoặc dữ liệu của bạn: [duy@xdev.asia](mailto:duy@xdev.asia)",
            ],
          },
          "Vui lòng ghi kèm phiên bản hệ điều hành và phiên bản ứng dụng (trong cửa sổ About của ứng dụng).",
        ],
      },
      {
        id: "legal",
        title: "Điều khoản và quyền riêng tư",
        blocks: ["[Điều khoản sử dụng](/vi/terms/) và [Chính sách quyền riêng tư](/vi/privacy/) áp dụng cho mọi ứng dụng xDev."],
      },
    ],
  },

  "delete-account": {
    title: "Xoá tài khoản Hungi",
    stamp: `Hungi của xDev · ${UPDATED}`,
    summary: "Bạn có thể xoá tài khoản Hungi và toàn bộ dữ liệu học tập bất cứ lúc nào, trong ứng dụng hoặc qua email.",
    sections: [
      {
        id: "in-app",
        title: "Cách 1: trong ứng dụng",
        blocks: [{ list: ["Mở Hungi và đăng nhập.", "Vào **Tôi → Cài đặt → Xoá tài khoản** và xác nhận. Tài khoản và dữ liệu bị xoá ngay."] }],
      },
      {
        id: "by-email",
        title: "Cách 2: không cần ứng dụng",
        blocks: [
          "Gửi email tới [duy@xdev.asia](mailto:duy@xdev.asia?subject=Xo%C3%A1%20t%C3%A0i%20kho%E1%BA%A3n%20Hungi) với tiêu đề \"Xoá tài khoản Hungi\", từ địa chỉ email bạn dùng để đăng nhập (Apple hoặc Google). Chúng tôi xác nhận và xoá trong vòng 30 ngày.",
        ],
      },
      {
        id: "what",
        title: "Dữ liệu bị xoá",
        blocks: [
          {
            list: [
              "Tài khoản: mã người dùng, email, tên hiển thị.",
              "Học tập: xưng hô, mục tiêu, kết quả kiểm tra, tiến độ, từ vựng, điểm, huy hiệu, hội thoại với AI.",
              "Gói đăng ký: mã giao dịch, loại gói, ngày hết hạn.",
            ],
          },
          "Chúng tôi không giữ lại bản sao nào sau khi xoá, trừ bản sao lưu tự động của máy chủ: bản sao lưu bị ghi đè sau tối đa 14 ngày.",
        ],
      },
      {
        id: "subscription",
        title: "Gói đăng ký",
        blocks: ["Gói Hungi Plus trên App Store không tự huỷ khi xoá tài khoản. Hãy huỷ trong Cài đặt iPhone → tên của bạn → Đăng ký."],
      },
    ],
  },

  roadmap: {
    kicker: "AI Research",
    title: "Lộ trình tự học LLM, RAG và Agent",
    stamp: "12 tuần · khoá học miễn phí · cập nhật 08/12/2026",
    summary:
      "Lộ trình tự học, đi từ cách LLM chạy tới một ứng dụng RAG có agent, có đánh giá và có quan trắc. Mỗi tuần có khoá học miễn phí, bài lab tự làm, và một tiêu chí để biết bạn đã xong.",
    how: {
      title: "Cách học",
      points: [
        "**Thời gian:** khoảng 7–10 giờ mỗi tuần, tức 1–2 giờ mỗi ngày trong 5 ngày. Đây là ước tính, không phải số đo.",
        "**Thứ tự mỗi tuần:** học khoá, làm lab, rồi tự kiểm theo dòng **Xong khi**. Chưa đạt thì chưa sang tuần sau.",
        "**Nền tảng cần có:** Python, Docker, gọi HTTP API, Git. Tuần 0 giúp bạn tự kiểm.",
        "**Công cụ:** mã nguồn mở, chạy trên máy của bạn. Không bắt buộc có GPU: mô hình nhỏ là đủ để học.",
        "**Không gắn với framework nào:** tự viết vòng lặp trước, sau đó mới dùng thư viện nếu muốn.",
        "**Từng bài:** dưới mỗi khoá có danh sách bài cần học cho tuần đó, mỗi bài một đường dẫn. Dòng **Dùng lại** nói tuần này lấy gì từ các tuần trước.",
        "**Video:** mình sẽ làm một series video theo lộ trình này trên [Facebook Học cùng Duy](https://www.facebook.com/duydev/). Tuần nào có video thì đường dẫn nằm ngay trong tuần đó.",
        "Ô đánh dấu được lưu trong trình duyệt này và không gửi đi đâu. Đổi máy hoặc xoá dữ liệu trình duyệt thì mất, nên hãy chép phần quan trọng vào ghi chú của bạn.",
      ],
    },
    overview: {
      title: "Sơ đồ 12 tuần",
      lede: "Đi từ trên xuống. Bấm vào một tuần để mở khoá học, lab và tiêu chí xong của tuần đó. Bấm vào một khoá để sang trang của khoá.",
      heads: ["Khoá học", "Tuần", "Kết quả"],
      legend: { required: "Khoá chính", done: "Lab đã xong" },
      phases: [
        { title: "Nền tảng", weeks: ["week-0", "week-1", "week-2"] },
        { title: "RAG", weeks: ["week-3", "week-4"] },
        { title: "Agent", weeks: ["week-5", "week-6", "week-7"] },
        { title: "An toàn và đo lường", weeks: ["week-8", "week-9"] },
        { title: "Mở rộng và đồ án", weeks: ["week-10", "week-11"] },
      ],
    },
    labels: { week: "Tuần", courses: "Khoá học", optional: "Thêm, nếu có thời gian", lab: "Lab", done: "Xong khi", none: "Không có khoá riêng: dùng tài liệu trong lab.", progress: "Đã làm {done}/{total} việc lab", reset: "Xoá đánh dấu", mapLab: "{total} việc lab", mapCount: "Lab {done}/{total}", close: "Đóng", from: "Dùng lại", prev: "Tuần trước", next: "Tuần sau", video: "Video của tuần này", lessons: "{n} bài của tuần này", lessonsPlain: "Coursera không có đường dẫn công khai cho từng bài: mở khoá rồi học theo thứ tự này." },
    weeks: [
      {
        id: "week-0",
        week: "0",
        title: "Tự kiểm nền tảng",
        goal: "Kiểm tra bạn đã có đủ nền để học tiếp. Việc nào còn khó thì ôn việc đó trước.",
        courses: [],
        lab: [
          "Chạy một ứng dụng có 2 dịch vụ bằng Docker Compose.",
          "Gọi một API bằng curl, gửi và đọc JSON.",
          "Viết một script Python gọi HTTP API và xử lý lỗi.",
          "Tạo nhánh Git, commit, và mở một pull request.",
        ],
        output: "Đủ nền để bắt đầu",
        done: "Bạn làm được cả 4 việc mà không cần tra từng bước.",
      },
      {
        id: "week-1",
        week: "1",
        title: "LLM, prompt và suy luận",
        goal: "Hiểu LLM tạo ra chữ như thế nào, viết prompt có chủ đích, và biết các con số khi chạy mô hình.",
        from: "Python và cách gọi HTTP API bạn đã tự kiểm ở [tuần 0](#week-0).",
        courses: ["intro-llm", "hf-llm", "prompt-eng", "vllm"],
        optional: ["serving"],
        lab: [
          "Chạy [Ollama](https://ollama.com) với một mô hình nhỏ trên máy.",
          "Gọi [API tương thích OpenAI của Ollama](https://docs.ollama.com/api/openai-compatibility). Đổi temperature và max tokens, ghi lại khác biệt.",
          "So sánh 3 cách viết prompt cho cùng một việc.",
          "Viết một ứng dụng chat dòng lệnh có giữ lịch sử hội thoại.",
        ],
        output: "Chat dòng lệnh chạy mô hình trên máy",
        done: "Bạn giải thích được 10 khái niệm: token, context window, temperature, embedding, KV cache, batching, quantization, TTFT, hallucination, system prompt.",
      },
      {
        id: "week-2",
        week: "2",
        title: "Embedding và vector database",
        goal: "Biến văn bản thành vector và tìm theo nghĩa, không chỉ theo từ khoá.",
        from: "Ollama đã cài ở [tuần 1](#week-1): nó cũng chạy được mô hình embedding trên máy.",
        courses: ["vector-db"],
        lab: [
          "Tạo embedding cho 100 đoạn văn bằng một mô hình chạy trên máy.",
          "Lưu vào [pgvector](https://github.com/pgvector/pgvector) hoặc [Qdrant](https://qdrant.tech/documentation/).",
          "Tìm 5 đoạn gần nhất cho một câu hỏi.",
          "So sánh kết quả khi dùng cosine và dot product.",
        ],
        output: "Script tìm kiếm theo nghĩa",
        done: "Script tìm kiếm theo nghĩa chạy được trên dữ liệu của chính bạn.",
      },
      {
        id: "week-3",
        week: "3",
        title: "RAG",
        goal: "Ghép tìm kiếm với LLM để trả lời từ tài liệu của bạn, có trích nguồn.",
        from: "chỉ mục vector của [tuần 2](#week-2) để tìm đoạn, và mô hình của [tuần 1](#week-1) để viết câu trả lời.",
        courses: ["zoomcamp"],
        lab: [
          "Chia tài liệu thành đoạn với 2 kích thước khác nhau, rồi so sánh câu trả lời.",
          "Trả lời kèm trích dẫn: đoạn nào, tài liệu nào.",
          "Trả lời “không biết” khi không tìm thấy đoạn nào liên quan.",
        ],
        output: "Hỏi đáp có trích nguồn",
        done: "Ứng dụng trả lời có nguồn, và nói “không biết” khi tài liệu không có câu trả lời.",
      },
      {
        id: "week-4",
        week: "4",
        title: "Đánh giá truy hồi và RAG tiếng Việt",
        goal: "Đo chất lượng truy hồi bằng số, rồi cải thiện cho tiếng Việt.",
        from: "ứng dụng hỏi đáp của [tuần 3](#week-3): tuần này đo phần truy hồi của nó.",
        courses: ["zoomcamp"],
        lab: [
          "Tạo bộ câu hỏi chuẩn (golden set) ít nhất 30 câu, mỗi câu có đoạn đúng.",
          "Đo hit rate@5 và MRR.",
          "So sánh tìm kiếm lai (BM25 + vector) với chỉ dùng vector.",
          "Thử một mô hình embedding hỗ trợ tiếng Việt và đo lại.",
        ],
        output: "Bảng số đo trước và sau",
        done: "Bạn có bảng số đo trước và sau mỗi thay đổi, trên cùng một bộ câu hỏi.",
      },
      {
        id: "week-5",
        week: "5",
        title: "Mẫu thiết kế agent",
        goal: "Hiểu agent là một vòng lặp: mô hình chọn công cụ, gọi, đọc kết quả, rồi quyết định bước tiếp.",
        from: "tìm kiếm RAG của [tuần 3](#week-3), làm một công cụ cho agent.",
        courses: ["agents-beginners", "agentic-ng"],
        lab: [
          "Tự viết vòng lặp agent, không dùng framework.",
          "Cho agent 2–3 công cụ, ví dụ tìm trong RAG của [tuần 3](#week-3), tính toán, gọi một API.",
          "Đặt giới hạn số bước để agent không chạy mãi.",
          "Ghi log từng bước: mô hình gọi công cụ nào, với tham số gì, nhận lại gì.",
        ],
        output: "Agent tự viết, có log",
        done: "Agent chọn đúng công cụ cho 5 câu hỏi kiểm tra, và log đủ để xem lại từng bước.",
      },
      {
        id: "week-6",
        week: "6",
        title: "MCP",
        goal: "Đưa công cụ của bạn cho mọi client hỗ trợ Model Context Protocol, thay vì viết riêng cho từng ứng dụng.",
        from: "các công cụ của agent ở [tuần 5](#week-5): đưa 2 công cụ trong đó vào server.",
        courses: ["mcp-dlai", "anthropic-academy"],
        optional: ["hf-mcp"],
        lab: [
          "Đọc [kiến trúc MCP](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture) và phần [tools của đặc tả](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) tại [modelcontextprotocol.io](https://modelcontextprotocol.io).",
          "Viết một MCP server có 2 công cụ bằng SDK chính thức, theo bài [Build an MCP server](https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server).",
          "Kết nối server với một MCP client có sẵn. Thử trước bằng [MCP Inspector](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector).",
          "Thêm xác thực khi server chạy qua HTTP.",
        ],
        output: "MCP server của bạn",
        done: "Một MCP client có sẵn gọi được công cụ trong server của bạn.",
      },
      {
        id: "week-7",
        week: "7",
        title: "Hàng đợi và tác vụ dài",
        goal: "Tách việc chạy lâu ra khỏi request, để người dùng không phải chờ và việc lỗi được chạy lại.",
        from: "agent của [tuần 5](#week-5), cho chạy như một tác vụ dài trong worker.",
        courses: ["celery"],
        lab: [
          "Đọc bài [AI Agents in Production](https://github.com/microsoft/ai-agents-for-beginners/tree/main/10-ai-agents-production) trong khoá AI Agents for Beginners.",
          "Dựng Celery với Redis làm hàng đợi.",
          "Đặt retry và timeout cho tác vụ.",
          "Gửi webhook khi xong, có chữ ký HMAC để bên nhận kiểm tra.",
        ],
        output: "Worker xử lý tác vụ dài",
        done: "Request trả về ngay, worker xử lý sau, và tác vụ lỗi được chạy lại.",
      },
      {
        id: "week-8",
        week: "8",
        title: "Bảo mật ứng dụng LLM",
        goal: "Biết các rủi ro chính của ứng dụng LLM, và tự thử tấn công ứng dụng của mình.",
        from: "ứng dụng RAG của [tuần 3](#week-3) và agent của [tuần 5](#week-5), làm đích để thử tấn công.",
        courses: ["owasp-llm", "quality-safety"],
        lab: [
          "Viết ít nhất 20 ca prompt injection: trực tiếp, và giấu trong tài liệu RAG.",
          "Chạy cả 20 ca vào ứng dụng của bạn và ghi kết quả.",
          "Che dữ liệu cá nhân (PII) trước khi gửi cho mô hình.",
        ],
        output: "Bảng kết quả 20 ca tấn công",
        done: "Bạn có bảng kết quả 20 ca: ca nào lọt, vì sao, và cách chặn.",
      },
      {
        id: "week-9",
        week: "9",
        title: "Đánh giá và quan trắc",
        goal: "Thấy ứng dụng đang làm gì và tốt tới đâu, bằng trace và số đo tự động.",
        from: "golden set của [tuần 4](#week-4) và log từng bước của agent ở [tuần 5](#week-5).",
        courses: ["eval-agents", "llmops-testing", "llmops", "otel-genai", "langfuse-otel"],
        lab: [
          "Gắn OpenTelemetry để có trace cho mỗi request.",
          "Tự cài [Langfuse](https://langfuse.com) trên máy [bằng Docker Compose](https://langfuse.com/self-hosting/deployment/docker-compose) và gửi trace về đó.",
          "Chấm điểm RAG tự động trên golden set của [tuần 4](#week-4).",
          "Làm dashboard: token, chi phí, TTFT, điểm đánh giá.",
        ],
        output: "Dashboard có dữ liệu thật",
        done: "Dashboard hiện dữ liệu thật từ ứng dụng của bạn.",
      },
      {
        id: "week-10",
        week: "10",
        title: "Đa phương thức",
        goal: "Nhận đầu vào không chỉ là chữ: ảnh và giọng nói.",
        from: "ứng dụng RAG của [tuần 3](#week-3), thêm đầu vào ảnh và giọng nói.",
        courses: [],
        lab: [
          "Hỏi đáp về ảnh bằng một mô hình thị giác (vision) chạy trên máy.",
          "Chuyển giọng nói thành chữ bằng một mô hình mã nguồn mở, ví dụ Whisper.",
          "Cho ứng dụng RAG của [tuần 3](#week-3) nhận câu hỏi bằng giọng nói hoặc bằng ảnh.",
        ],
        output: "Nhận ảnh hoặc giọng nói",
        done: "Ứng dụng nhận được ít nhất một loại đầu vào không phải chữ.",
      },
      {
        id: "week-11",
        week: "11–12",
        title: "Đồ án",
        goal: "Ghép mọi thứ vào một sản phẩm nhỏ giải một bài toán thật.",
        from: "RAG ([tuần 3](#week-3) và [tuần 4](#week-4)), agent ([tuần 5](#week-5)), MCP ([tuần 6](#week-6)), hàng đợi ([tuần 7](#week-7)), bảo mật ([tuần 8](#week-8)), đánh giá và trace ([tuần 9](#week-9)).",
        courses: [],
        optional: ["berkeley"],
        lab: [
          "Chọn một bài toán thật, của bạn hoặc của nhóm.",
          "Kết hợp RAG, agent hoặc MCP, đánh giá và trace.",
          "Viết README: kiến trúc, cách chạy, số đo, giới hạn.",
          "Trình bày trong 10 phút.",
        ],
        output: "Repo chạy được, có số đo",
        done: "Người khác chạy được repo theo README, và thấy số đo đánh giá cùng dashboard.",
      },
    ],
    notes: {
      title: "Lưu ý",
      points: [
        "Đường dẫn và điều kiện miễn phí được kiểm ngày 08/12/2026 và có thể đổi. Hãy xem lại trang của từng khoá.",
        "Bài học của DeepLearning.AI yêu cầu đăng nhập mới mở được. Video xem miễn phí; bài chấm điểm và chứng chỉ có thể cần gói trả phí.",
        "Khoá trên Coursera: xem tuỳ chọn học miễn phí (audit) trên trang khoá. Học miễn phí thường không có chứng chỉ. Khoá này không có đường dẫn công khai cho từng bài, nên lộ trình chỉ ghi tên các phần.",
        "Bài nào thuộc tuần nào, và tuần nào dùng lại gì, là cách chia của lộ trình này, không phải của các khoá học.",
        "Thời lượng mỗi tuần là ước tính. Bạn có thể học chậm hơn, miễn là làm đủ lab.",
      ],
    },
  },
  notFound: { title: "Không tìm thấy trang", body: "Không có gì ở địa chỉ này.", home: "Về trang chủ" },
  brand: {
    eyebrow: "xdev.asia / brand",
    title: "Thương hiệu",
    lede: "Logo xDev là hai lưỡi gấp cắt nhau thành chữ x. Lưỡi xanh là bạn. Lưỡi cam là agent. Chỗ hai lưỡi gặp nhau thì sáng lên.",
    logoTitle: "Logo",
    versions: {
      icon: { name: "Icon", body: "Bản chính: nền tối, hai lưỡi được chiếu sáng từ trên, lõi sáng ở giữa. Dùng từ 48 px trở lên." },
      blue: { name: "Icon xanh", body: "Bản phụ, chỉ dành cho thương hiệu cha, khi icon tối không hợp." },
      lit: { name: "Logo có ánh sáng", body: "Logo không nền, cho bề mặt tối." },
      flat: { name: "Logo phẳng", body: "Cho bề mặt sáng, in ấn và một màu. Lưỡi của bạn lấy màu chữ." },
      tile: { name: "Tile nhỏ", body: "Bản phẳng cho 16 đến 32 px: favicon và avatar nhỏ." },
    },
    download: "Tải SVG",
    systemsTitle: "Hệ thống",
    systemsIntro: "Mọi hệ thống của xDev giữ lưỡi của bạn ở cùng một chỗ. Chỉ phía agent thay đổi. Không hệ thống nào có màu riêng.",
    systems: {
      xdev: { body: "Logo cha: xDev nói chung, và mọi ứng dụng chưa có logo riêng.", shape: "Lưỡi cam: agent cắt ngang đường của bạn." },
      ui: { body: "Design token và component React dùng chung cho mọi giao diện xDev.", shape: "Bốn ô với bốn sắc độ, như một hàng token." },
    },
    colourTitle: "Màu",
    colours: {
      blue: { name: "Xanh xDev", use: "Lưỡi của bạn trong logo phẳng, và màu nhấn của giao diện." },
      orange: { name: "Cam agent", use: "Phía agent của mọi logo. Không dùng ở nơi nào khác." },
      you: { name: "Lưỡi của bạn, có ánh sáng", use: "Sáng ở trên, tối hơn ở dưới nếp gấp." },
      agent: { name: "Lưỡi agent, có ánh sáng", use: "Cùng nếp gấp đó, màu cam." },
      ground: { name: "Nền icon", use: "Tối, có quầng xanh ở phía bạn và quầng cam ở phía agent." },
      core: { name: "Lõi", use: "Nơi hai lưỡi chồng lên nhau. Điểm sáng nhất của logo." },
    },
    typeTitle: "Chữ",
    type: [
      "Tên được đặt bằng **Be Vietnam Pro 800**. Tên của một hệ thống đi sau, độ đậm 500 và nhạt hơn một bậc: **xDev** UI.",
    ],
    rulesTitle: "Quy tắc",
    rules: [
      "Để khoảng trống quanh logo ít nhất bằng bề rộng một lưỡi.",
      "Không đổi màu phía agent. Nó luôn là #ff7a3d.",
      "Không đảo hai lưỡi. Bạn ở bên trái.",
      "Không dùng hình agent mà thiếu lưỡi của bạn.",
      "Không kéo giãn, xoay, hay thêm hiệu ứng khác lên icon.",
    ],
    filesTitle: "File",
    files: [
      "Mỗi hình trên trang này dẫn tới file SVG của nó. Hãy dùng các file này, đừng vẽ lại logo.",
      "Bộ đầy đủ, gồm cả icon ứng dụng cho iOS và Android, nằm trong design system: [xdev-ui/assets/brand](https://github.com/xdev-asia/xdev-ui/tree/main/assets/brand).",
    ],
  },
  footer: {
    lede: "Công cụ AI, ứng dụng và chia sẻ của Trần Đức Duy.",
    appsTitle: "Sản phẩm",
    xdevTitle: "xDev",
    contactTitle: "Liên hệ",
    trademarks: "Tên sản phẩm và logo thuộc về chủ sở hữu của chúng.",
  },
};
