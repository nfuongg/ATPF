export const assignments = [
  {
    id: 1,
    baiTap: "Bài 1",
    title: "Thao tác cơ bản với tệp tin và thư mục",
    icon: "📁",
    tags: ["Quản lý tệp tin", "Thư mục", "Windows"],
    pdfLink: "https://drive.google.com/file/d/1u6QQIwTcoqJhhFe2irP6JtV-w32ByUJY/view?usp=drive_link",
    goal: "Rèn luyện kỹ năng thao tác với tệp tin và thư mục trên hệ điều hành Windows: tạo mới, đổi tên, sao chép, di chuyển, xóa và khôi phục bằng File Explorer.",
    summary: "Thực hành sử dụng File Explorer để tạo thư mục và tệp tin, đổi tên tệp, sao chép (Copy & Paste), di chuyển (Cut & Paste), xóa tệp vào Thùng rác, xóa vĩnh viễn bằng Shift+Delete, và khôi phục tệp đã xóa từ Recycle Bin.",
    sections: [
      {
        title: "Mục tiêu bài tập",
        content: "Rèn luyện kỹ năng thao tác với tệp tin và thư mục trên hệ điều hành Windows: tạo mới, đổi tên, sao chép, di chuyển, xóa và khôi phục tệp tin/thư mục bằng File Explorer."
      },
      {
        title: "Các bước thực hiện",
        steps: [
          { step: "01", title: "Mở File Explorer", desc: "Nhấn tổ hợp phím Windows + E để mở cửa sổ File Explorer." },
          { step: "02", title: "Truy cập ổ đĩa lưu trữ", desc: "Nhấp vào This PC ở cột bên trái, sau đó nhấp đúp vào ổ đĩa D: (hoặc mở thư mục Documents nếu máy chỉ có ổ C:)." },
          { step: "03", title: "Tạo thư mục thực hành chính", desc: "Nhấp chuột phải vào khoảng trống → New → Folder. Đặt tên thư mục theo mẫu ThucHanh_HoTen (ví dụ: ThucHanh_NguyenVanA) rồi nhấn Enter." },
          { step: "04", title: "Mở thư mục vừa tạo", desc: "Nhấp đúp vào thư mục vừa tạo để vào bên trong." },
          { step: "05", title: "Tạo tệp tin văn bản", desc: "Nhấp chuột phải vào khoảng trống → New → Text Document. Đặt tên tệp là GhiChu.txt rồi nhấn Enter." },
          { step: "06", title: "Đổi tên tệp tin", desc: "Nhấp chuột phải vào tệp GhiChu.txt → chọn Rename. Đổi tên thành GhiChuQuanTrong.txt rồi nhấn Enter." },
          { step: "07", title: "Tạo thư mục con", desc: "Nhấp chuột phải vào khoảng trống trong thư mục thực hành → New → Folder. Đặt tên là TaiLieu rồi nhấn Enter." },
          { step: "08", title: "Sao chép tệp tin (Copy & Paste)", desc: "Nhấp chuột phải vào GhiChuQuanTrong.txt → Copy (hoặc Ctrl+C). Mở thư mục TaiLieu, nhấp chuột phải vào khoảng trống → Paste (hoặc Ctrl+V)." },
          { step: "09", title: "Di chuyển tệp tin (Cut & Paste)", desc: "Quay lại thư mục thực hành chính, tạo tệp mới DiChuyen.txt. Nhấp chuột phải vào DiChuyen.txt → Cut (hoặc Ctrl+X). Mở thư mục TaiLieu, nhấp chuột phải vào khoảng trống → Paste (hoặc Ctrl+V)." },
          { step: "10", title: "Xóa tệp tin (vào Thùng rác)", desc: "Trong thư mục TaiLieu, nhấp chuột phải vào GhiChuQuanTrong.txt → chọn Delete." },
          { step: "11", title: "Xóa vĩnh viễn tệp tin", desc: "Chọn tệp DiChuyen.txt, nhấn giữ Shift rồi nhấn Delete. Khi hộp thoại cảnh báo hiện ra, chọn Yes để xác nhận xóa vĩnh viễn." },
          { step: "12", title: "Khôi phục tệp tin từ Thùng rác", desc: "Mở Recycle Bin trên màn hình nền. Tìm tệp GhiChuQuanTrong.txt, nhấp chuột phải → chọn Restore." },
        ]
      },
      {
        title: "Kết quả đạt được",
        highlights: [
          { emoji: "✅", text: "Thành thạo thao tác tạo mới, đổi tên, sao chép và di chuyển tệp tin/thư mục bằng File Explorer" },
          { emoji: "✅", text: "Biết cách xóa tệp vào Thùng rác và phân biệt với xóa vĩnh viễn bằng Shift+Delete" },
          { emoji: "✅", text: "Thực hiện thành công thao tác khôi phục tệp tin đã xóa từ Thùng rác (Recycle Bin)" },
          { emoji: "✅", text: "Nắm vững quy trình quản lý tệp tin/thư mục cơ bản trên hệ điều hành Windows" },
        ]
      }
    ]
  },
  {
    id: 2,
    baiTap: "Bài 2",
    title: "Tìm kiếm và đánh giá thông tin học thuật",
    icon: "🔍",
    tags: ["Tìm kiếm thông tin", "Đánh giá nguồn tin", "Nghiên cứu học thuật", "Độ tin cậy"],
    pdfLink: "https://docs.google.com/spreadsheets/d/1RDYm_88dFQvF7ESYEnhBGOKRtEtnj48B/edit?usp=drive_link&ouid=113951205524854333895&rtpof=true&sd=true",
    goal: "Rèn luyện kỹ năng tìm kiếm, tổng hợp và đánh giá độ tin cậy của các nguồn tài liệu học thuật phục vụ cho một đề tài nghiên cứu cụ thể, dựa trên nhiều tiêu chí như tác giả, phương pháp nghiên cứu, bối cảnh và mức độ phù hợp với đề tài.",
    summary: "Tổng hợp và đánh giá 14 nguồn tài liệu học thuật (bài báo khoa học trong và ngoài nước) liên quan đến đề tài 'Ảnh hưởng của khó khăn trong cuộc sống hàng ngày đến hiệu quả học tập của sinh viên năm hai Khoa Ngôn ngữ và Văn hóa Anh, ULIS - ĐHQGHN', chia thành 6 nhóm chủ đề và xếp hạng độ tin cậy theo thang 5 sao.",
    sections: [
      {
        title: "Chủ đề nghiên cứu",
        content: "Đề tài: 'Ảnh hưởng của khó khăn trong cuộc sống hàng ngày đến hiệu quả học tập của sinh viên năm hai Khoa Ngôn ngữ và Văn hóa Anh, ULIS - ĐHQGHN'. Bảng tổng hợp gồm 2 sheet: 'Tổng hợp nguồn tài liệu' (liệt kê chi tiết 14 nguồn theo tác giả, năm, phương pháp, đối tượng, nội dung chính, hạn chế) và 'Tóm tắt đánh giá' (nhận xét độ tin cậy và mức độ phù hợp với đề tài của từng nguồn)."
      },
      {
        title: "Phân loại nguồn tài liệu theo nhóm chủ đề",
        steps: [
          { step: "01", title: "Nhóm 1 – Khó khăn trong cuộc sống hàng ngày của sinh viên", desc: "4 nghiên cứu (Kwon, Kim & Kwak 2018; Nguyễn Thị Tứ & Đào Thị Duyên 2019; Brooker, Brooker & Lawrence 2017; Zhu 2023) chỉ ra các khó khăn phổ biến: quản lý thời gian, giao tiếp, khối lượng công việc, áp lực tài chính và tâm lý." },
          { step: "02", title: "Nhóm 2A – Ảnh hưởng của khó khăn tâm lý đến hiệu quả học tập", desc: "2 nghiên cứu trong nước (Dương Thị Thoan và cộng sự 2020-2021; Trần Thảo Vi và nhóm nghiên cứu 2018-2021) cho thấy áp lực từ nhà trường, gia đình và kỳ vọng điểm số gây lo âu, giảm tập trung và hiệu suất học tập." },
          { step: "03", title: "Nhóm 2B – Ảnh hưởng của khó khăn tài chính đến hiệu quả học tập", desc: "2 nghiên cứu quốc tế (Joo 2008 tại Mỹ; Harding 2011 tại Anh) chứng minh căng thẳng tài chính và chậm trễ hỗ trợ tài chính làm giảm kết quả học tập, tăng nguy cơ bỏ học." },
          { step: "04", title: "Nhóm 2C – Ảnh hưởng của khó khăn trong các mối quan hệ đến hiệu quả học tập", desc: "2 nghiên cứu (Nguyễn Huỳnh Trang 2020 tại Việt Nam; Khan, Khan & Raza 2025 tại Pakistan) phân tích tác động của yếu tố gia đình và tình cảm cá nhân đến động lực và kết quả học tập." },
          { step: "05", title: "Nhóm 2D – Ảnh hưởng của khó khăn trong học tập đến hiệu quả học tập", desc: "2 nghiên cứu (Anh, T.V. 2014 tại Việt Nam; Smart, Kelley & Conant tại Mỹ) cho thấy chương trình học, cơ sở vật chất và phương pháp giảng dạy phù hợp có ảnh hưởng rõ rệt đến kết quả học tập." },
          { step: "06", title: "Nhóm 3 – Nguyên nhân dẫn đến khó khăn trong cuộc sống sinh viên", desc: "2 nghiên cứu mới nhất (Mwale và cộng sự 2024 tại Zambia; Lê Như Thuật & Đỗ Thị Phương Thảo 2024 tại Việt Nam) phân tích nguyên nhân khách quan (cơ sở vật chất, chương trình học) và chủ quan (khả năng thích ứng, kỹ năng mềm)." },
        ]
      },
      {
        title: "5 Tiêu chí đánh giá độ tin cậy nguồn tin",
        highlights: [
          { emoji: "👤", text: "Tác giả & năm công bố: xác định ai thực hiện nghiên cứu và tính cập nhật của dữ liệu" },
          { emoji: "🔬", text: "Phương pháp nghiên cứu: định lượng, định tính hay hỗn hợp, quy mô mẫu khảo sát" },
          { emoji: "🌍", text: "Đối tượng & bối cảnh: mức độ tương đồng giữa đối tượng khảo sát với sinh viên ULIS" },
          { emoji: "⚠️", text: "Hạn chế của nghiên cứu: cỡ mẫu nhỏ, bối cảnh văn hóa khác biệt, dữ liệu đã cũ" },
          { emoji: "⭐", text: "Xếp hạng độ tin cậy theo thang 5 sao: Cao (★★★★-★★★★★), Trung bình (★★★), Thấp (★★-★)" },
        ]
      },
      {
        title: "Kết quả",
        content: "Tổng hợp được 14 nguồn tài liệu học thuật, chia thành 6 nhóm chủ đề liên quan trực tiếp đến đề tài nghiên cứu. Trong đó, 7 nguồn được xếp hạng độ tin cậy cao (★★★★), 7 nguồn ở mức trung bình (★★★), không có nguồn nào bị đánh giá thấp. Bảng 'Tóm tắt đánh giá' cho thấy các nghiên cứu trong nước hoặc dùng đa phương pháp với mẫu lớn thường có mức độ phù hợp với đề tài cao hơn, trong khi các nguồn từ bối cảnh nước ngoài quá khác biệt (Zambia, Pakistan...) tuy độ tin cậy học thuật cao nhưng mức độ phù hợp với đề tài chỉ ở mức thấp đến trung bình."
      }
    ]
  },
  {
    id: 3,
    baiTap: "Bài 3",
    title: "Viết Prompt hiệu quả cho các tác vụ học tập",
    icon: "✍️",
    tags: ["Prompt Engineering", "ChatGPT", "LLM", "Kỹ năng học tập"],
    pdfLink: "https://drive.google.com/file/d/1zytDZWfXtPwyWoo4Zf6kVqX6CbTXy3zQ/view?usp=drive_link",
    goal: "Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của các mô hình ngôn ngữ lớn (LLM) trong học tập.",
    summary: "Thiết kế và thử nghiệm 9 phiên bản prompt (3 cấp độ: cơ bản, cải tiến, nâng cao) cho 3 tác vụ học tập phổ biến — tóm tắt tài liệu, giải thích khái niệm phức tạp, tạo bộ câu hỏi ôn tập — bằng ChatGPT, từ đó rút ra nguyên tắc viết prompt hiệu quả.",
    sections: [
      {
        title: "Mục tiêu & Bối cảnh thực hành",
        content: "Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của LLM trong học tập. Thực hành thiết kế và thử nghiệm prompt với ChatGPT cho 3 tác vụ học tập phổ biến, mỗi tác vụ viết 3 phiên bản prompt từ cơ bản đến nâng cao rồi so sánh, phân tích kết quả."
      },
      {
        title: "3 Cấp độ Prompt đã thử nghiệm",
        steps: [
          { step: "🟢", title: "Cơ bản", desc: "Câu lệnh ngắn, không nêu ngữ cảnh hay cấu trúc (VD: 'Tóm tắt bài đọc sau đây') → đầu ra chung chung, thiếu chi tiết, chưa phù hợp học thuật." },
          { step: "🟡", title: "Cải tiến", desc: "Bổ sung yêu cầu về cấu trúc, đối tượng đọc, độ dài cụ thể (VD: chia 3 phần luận điểm – luận cứ – kết luận, giới hạn 200-250 từ) → đầu ra có tổ chức, bám sát yêu cầu hơn." },
          { step: "🔴", title: "Nâng cao", desc: "Kết hợp Role Prompting (đóng vai giáo sư/chuyên gia), Chain-of-Thought (yêu cầu suy nghĩ từng bước) và Few-shot Examples (ví dụ mẫu đầu ra) → đầu ra chuyên sâu, đúng chuẩn học thuật, gần như dùng được ngay." },
        ]
      },
      {
        title: "3 Tác vụ học tập thực nghiệm",
        highlights: [
          { emoji: "📄", text: "Tóm tắt bài đọc/tài liệu học thuật: thử nghiệm trên một bài viết về mô hình AI 'Claude Mythos' và nguy cơ an ninh mạng" },
          { emoji: "💡", text: "Giải thích khái niệm phức tạp: giải thích 'Học máy (Machine Learning)' cho sinh viên năm nhất chưa có nền tảng lập trình, theo phương pháp ELI5" },
          { emoji: "📝", text: "Tạo bộ câu hỏi ôn tập: thiết kế câu hỏi trắc nghiệm, tự luận, phân tích cho chủ đề 'Cách mạng Công nghiệp lần thứ nhất (1760-1840)', ở mức nâng cao áp dụng thang đo Bloom's Taxonomy" },
        ]
      },
      {
        title: "Vì sao Prompt Nâng cao hiệu quả hơn",
        highlights: [
          { emoji: "🎭", text: "Role Prompting: giao vai trò cụ thể cho AI (VD: 'Bạn là giáo sư...') giúp câu trả lời chuyên sâu, đúng ngữ cảnh hơn" },
          { emoji: "🔗", text: "Chain-of-Thought: yêu cầu AI suy nghĩ từng bước giúp đầu ra logic hơn, ít bỏ sót, nhất là với tác vụ phức tạp" },
          { emoji: "📐", text: "Cấu trúc rõ ràng: định dạng đầu ra cụ thể (tiêu đề, số điểm, độ dài) giúp kết quả đúng kỳ vọng, ít phải sửa lại" },
          { emoji: "🧩", text: "Few-shot Examples: cho AI xem ví dụ mẫu trước giúp AI hiểu đúng phong cách và định dạng mong muốn" },
          { emoji: "🎯", text: "Xác định đối tượng: nêu rõ người đọc (sinh viên năm nhất, người mới bắt đầu...) giúp AI chọn ngôn ngữ phù hợp" },
        ]
      },
      {
        title: "Nguyên tắc & mẹo viết Prompt hiệu quả",
        steps: [
          { step: "01", title: "Cụ thể hóa nhiệm vụ", desc: "Không chỉ nói 'giải thích', hãy nói rõ 'giải thích cho sinh viên năm nhất trong 300 từ'." },
          { step: "02", title: "Giao vai trò (Role Prompting)", desc: "Bắt đầu bằng 'Bạn là...' để định hướng phong cách phản hồi." },
          { step: "03", title: "Yêu cầu định dạng đầu ra", desc: "Chỉ rõ số điểm, tiêu đề, độ dài, bảng, bullet point..." },
          { step: "04", title: "Dùng Chain-of-Thought", desc: "Thêm 'Hãy suy nghĩ từng bước' cho các tác vụ phân tích phức tạp." },
          { step: "05", title: "Cho ví dụ mẫu (Few-shot)", desc: "Cho AI xem 1-2 ví dụ đầu ra mà mình kỳ vọng." },
          { step: "06", title: "Xác định đối tượng", desc: "Nêu rõ 'người đọc là ai' để AI chọn ngôn ngữ phù hợp." },
          { step: "07", title: "Lặp lại và cải thiện", desc: "Nếu kết quả chưa đạt, thêm ràng buộc rồi thử lại." },
          { step: "08", title: "Tránh prompt mơ hồ", desc: "Thay 'tóm tắt ngắn' bằng 'tóm tắt trong 150-200 từ'." },
        ]
      },
      {
        title: "Kết luận",
        content: "Qua thực hành thử nghiệm 9 prompt trên 3 tác vụ học tập, prompt nâng cao (kết hợp role prompting, chain-of-thought, few-shot) luôn cho kết quả chất lượng cao hơn đáng kể so với prompt cơ bản, đặc biệt về độ chi tiết, cấu trúc và tính phù hợp với mục đích học thuật. Viết prompt là kỹ năng có thể học và cải thiện được, ngày càng quan trọng khi AI được tích hợp sâu vào học tập và làm việc."
      }
    ]
  },
  {
    id: 4,
    baiTap: "Bài 4",
    title: "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
    icon: "🧰",
    tags: ["Cộng tác trực tuyến", "Trello", "Google Workspace", "Discord"],
    pdfLink: "https://drive.google.com/file/d/1mOioumM6GE38YdNURe1pcdiMVurgJty3/view?usp=drive_link",
    goal: "Nghiên cứu, tổng hợp và trình bày các phương pháp quản lý học tập hiệu quả cho sinh viên thông qua việc phối hợp sử dụng các công cụ hợp tác trực tuyến trong một dự án nhóm kéo dài một tuần.",
    summary: "Thực hành phối hợp Trello, Google Docs, Google Drive, Discord và Google Calendar trong dự án nhóm về chủ đề 'Kỹ Năng Quản Lý Học Tập Của Sinh Viên' — với vai trò nghiên cứu, tổng hợp nội dung và điều phối hoạt động nhóm.",
    sections: [
      {
        title: "Bối cảnh dự án",
        content: "Nhóm thực hiện dự án 'Kỹ Năng Quản Lý Học Tập Của Sinh Viên' trong vòng 1 tuần, nhằm khảo sát các thách thức phổ biến của sinh viên trong quản lý thời gian và nhiệm vụ học tập, đề xuất công cụ/phương pháp phù hợp với thực tiễn sinh viên Việt Nam và tạo tài liệu tham khảo cho cộng đồng sinh viên. Tôi đảm nhận vai trò nghiên cứu và tổng hợp nội dung, đồng thời quản lý tài liệu và điều phối hoạt động nhóm — xây dựng cấu trúc tài liệu trên Google Docs, phân loại tệp tin trên Google Drive, theo dõi tiến độ cá nhân trên Trello, trao đổi nhóm qua Discord và lên lịch các mốc quan trọng trên Google Calendar."
      },
      {
        title: "Hệ thống công cụ sử dụng",
        steps: [
          { step: "📋", title: "Trello – Quản lý nhiệm vụ", desc: "Tạo board, chia cột Backlog / Đang thực hiện / Chờ review / Hoàn thành; mỗi thẻ có deadline và checklist để theo dõi tiến độ cá nhân." },
          { step: "📄", title: "Google Docs – Soạn thảo cộng tác", desc: "Xây dựng cấu trúc tài liệu chung, soạn thảo trực tiếp theo thời gian thực, dùng Comment để trao đổi và theo dõi lịch sử chỉnh sửa theo tên tài khoản." },
          { step: "💾", title: "Google Drive – Lưu trữ & chia sẻ", desc: "Tổ chức thư mục nhiều cấp (nháp, nội dung nhóm, tài liệu tham khảo, minh chứng, final), đặt tên tệp chuẩn hoá và phân quyền view/edit cho từng thành viên." },
          { step: "💬", title: "Discord – Giao tiếp nhóm", desc: "Tương tác, trao đổi nhanh với các thành viên trong suốt quá trình thực hiện dự án." },
          { step: "📅", title: "Google Calendar – Lên lịch & nhắc nhở", desc: "Tạo sự kiện deadline, lịch họp nhóm, bật nhắc trước 1 ngày và 30 phút, dùng màu sắc phân loại hoạt động để đồng bộ cả nhóm." },
        ]
      },
      {
        title: "Ba thách thức & giải pháp",
        highlights: [
          { emoji: "📅", text: "Quản lý lịch trình trên Google Calendar: một số thành viên bỏ lỡ deadline/cuộc họp → tạo lịch dùng chung, bật nhắc trước 1 ngày và 30 phút, dùng màu sắc riêng cho từng loại hoạt động" },
          { emoji: "📋", text: "Theo dõi tiến độ trên Trello: nhiệm vụ đã xong nhưng chưa cập nhật trạng thái thẻ → mỗi thành viên tự cập nhật ngay sau khi hoàn thành, cả nhóm rà soát bảng vào cuối mỗi ngày" },
          { emoji: "📝", text: "Cộng tác trên Google Docs: nội dung trùng lặp, chỉnh sửa chồng chéo giữa các thành viên → phân chia rõ mục cho từng người, dùng Comment và chế độ Suggesting thay vì sửa trực tiếp phần của người khác" },
        ]
      },
      {
        title: "Bài học kinh nghiệm",
        content: "Mỗi công cụ có thế mạnh riêng — Trello mạnh về quản lý tiến độ, Google Docs về cộng tác nội dung, Drive về lưu trữ và phân quyền, Discord về giao tiếp tức thời, Calendar về lên lịch và nhắc nhở — kết hợp cả 5 công cụ tạo thành một hệ sinh thái làm việc hoàn chỉnh. Kỷ luật và quy ước nhóm (quy tắc đặt tên tệp, lịch cập nhật Trello, quy định phản hồi Discord) quan trọng không kém công cụ. Minh bạch hoá đóng góp cá nhân qua lịch sử chỉnh sửa Docs và hoạt động Trello giúp mỗi thành viên có trách nhiệm hơn, và kỹ năng số trở thành năng lực thiết yếu cho môi trường làm việc hiện đại."
      }
    ]
  },
  {
    id: 5,
    baiTap: "Bài 5",
    title: "Infographic Dinh Dưỡng Gym Bằng AI",
    icon: "🥗",
    tags: ["Infographic", "Dinh dưỡng Gym", "AI tạo sinh"],
    pdfLink: "https://drive.google.com/file/d/1Sm6DIQRDSHIWpPx5Y5RySlPEpbmgoTJl/view?usp=drive_link",
    goal: "Phối hợp ba công cụ AI (ChatGPT, Gemini, Canva AI) để tạo ra một infographic dinh dưỡng cho người mới tập gym — thông tin chính xác, dễ hiểu, thiết kế bắt mắt và có thể chia sẻ trên mạng xã hội.",
    summary: "Thực hiện infographic \"Dinh Dưỡng Chuẩn Cho Người Tập Gym – Từ A Đến Z\" (1080x1920px, dùng cho Instagram/Facebook) theo quy trình 3 bước: ChatGPT viết nội dung, Gemini tạo hình ảnh minh họa, Canva AI thiết kế bố cục — kèm phân tích vai trò, điểm mạnh, hạn chế và các vấn đề đạo đức khi ứng dụng AI tạo sinh.",
    sections: [
      {
        title: "Dự án sáng tạo",
        content: "Infographic mang tên \"Dinh Dưỡng Chuẩn Cho Người Tập Gym – Từ A Đến Z\", định dạng dọc 1080x1920px để đăng trên Instagram/Facebook. Mục tiêu: cung cấp thông tin dinh dưỡng chính xác, dễ hiểu cho người mới bắt đầu tập gym; thiết kế bắt mắt, dễ chia sẻ trên mạng xã hội; và thể hiện khả năng phối hợp nhiều công cụ AI để hoàn thiện sản phẩm."
      },
      {
        title: "Quy trình 3 bước sử dụng AI",
        steps: [
          { step: "01", title: "ChatGPT (GPT-4o) – Tạo nội dung văn bản", desc: "Prompt tạo dàn ý 5-6 phần chính (tiêu đề tối đa 5 từ, 3-4 bullet); viết nội dung chi tiết kèm số liệu cụ thể (vd 1.6-2.2g protein/kg cân nặng); rút gọn mỗi bullet còn tối đa 10 từ và thêm emoji cho sinh động." },
          { step: "02", title: "Gemini – Tạo hình ảnh minh họa", desc: "Tạo nhân vật người tập gym phong cách flat design, màu sáng, nền trắng; tạo hình nhóm thực phẩm lành mạnh (ức gà, trứng, bông cải xanh, gạo lứt, chuối, protein shake) sắp xếp dạng lưới; tạo bộ icon thời điểm ăn uống trước/trong/sau khi tập." },
          { step: "03", title: "Canva AI – Thiết kế infographic", desc: "Prompt yêu cầu phong cách hiện đại, năng động, tông màu xanh dương - xanh lá, đầy đủ các phần: lượng protein, thực phẩm lành mạnh, thời gian ăn uống và hydrat hóa." },
        ]
      },
      {
        title: "So sánh 3 công cụ AI",
        content: "Ba công cụ bổ trợ nhau: ChatGPT phụ trách \"não\" (nội dung) — chất lượng cao, dễ tùy chỉnh nhưng không tạo được hình ảnh; Gemini phụ trách \"mắt\" (hình ảnh) — sáng tạo, đa dạng phong cách nhưng khó kiểm soát chi tiết nhỏ; Canva AI phụ trách \"tay\" (thiết kế) — giao diện kéo-thả trực quan, nhiều template nhưng cần tài khoản Pro để mở khóa đầy đủ. Không công cụ nào hoàn thiện độc lập, nhưng kết hợp cả ba cho ra sản phẩm chuyên nghiệp nhanh hơn nhiều so với làm thủ công."
      },
      {
        title: "Vai trò của AI: Điểm mạnh & Hạn chế",
        highlights: [
          { emoji: "✅", text: "Tổng hợp thông tin nhanh: ChatGPT rút ngắn thời gian tra cứu từ 2-3 giờ xuống còn vài giây" },
          { emoji: "✅", text: "Tạo hình ảnh sáng tạo: Gemini thay thế vai trò nhà thiết kế, giúp cá nhân hóa dù không biết vẽ" },
          { emoji: "✅", text: "Gợi ý bố cục: Magic Design của Canva AI rút ngắn thời gian chọn template từ 30 phút còn 5 phút" },
          { emoji: "⚠️", text: "Thiếu kiến thức địa phương hóa: AI đôi khi đề xuất thực phẩm không phổ biến ở Việt Nam như quinoa, kale" },
          { emoji: "⚠️", text: "Hình ảnh AI đôi khi lỗi: tư thế không tự nhiên hoặc tay biến dạng, cần thử lại nhiều lần" },
          { emoji: "⚠️", text: "Nội dung AI còn chung chung, cần bổ sung trải nghiệm và góc nhìn cá nhân để tạo khác biệt" },
        ]
      },
      {
        title: "Vấn đề đạo đức cần cân nhắc",
        highlights: [
          { emoji: "📄", text: "Quyền sở hữu nội dung: cần làm rõ sản phẩm AI thuộc về người dùng hay nền tảng, vì chính sách có thể thay đổi" },
          { emoji: "🔍", text: "Độ chính xác thông tin: AI có thể \"hallucination\" nên với chủ đề dinh dưỡng cần kiểm tra chéo nguồn đáng tin cậy" },
          { emoji: "🏷️", text: "Minh bạch với người đọc: nên ghi chú nội dung được AI hỗ trợ, nhất là với nội dung sức khỏe" },
          { emoji: "⚖️", text: "Thiên kiến trong AI: hình ảnh AI dễ tái tạo chuẩn vẻ đẹp nhất định, cần điều chỉnh prompt để tránh củng cố" },
        ]
      },
      {
        title: "Bài học rút ra",
        content: "Quy trình làm infographic truyền thống thường mất 7-12 giờ; với AI, toàn bộ quy trình rút ngắn còn khoảng 1-1.5 giờ. Vai trò người sáng tạo chuyển từ \"người thực hiện\" thành \"người chỉ đạo và biên tập\". AI không thay thế sáng tạo của con người mà khuếch đại nó; kỹ năng viết prompt rõ ràng, cụ thể là năng lực cốt lõi, và luôn cần dành ít nhất 30-50% công sức để biên tập, chọn lọc, cá nhân hóa đầu ra AI."
      }
    ]
  },
  {
    id: 6,
    baiTap: "Bài 6",
    title: "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    icon: "🤖",
    tags: ["AI có trách nhiệm", "Liêm chính học thuật", "Chính sách VinUni", "Viết luận cùng AI"],
    pdfLink: "https://drive.google.com/file/d/1A9-ymyWbJUQakEl65Gy30gnnp0rZ41ps/view?usp=drive_link",
    goal: "Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học tập, nghiên cứu — thông qua tìm hiểu chính sách AI thực tế của một trường đại học và thực hành trực tiếp trên một nhiệm vụ viết luận.",
    summary: "Phân tích chính sách sử dụng AI tạo sinh của VinUniversity, thực hành quy trình 5 bước dùng AI (Claude) để hoàn thiện một bài luận học thuật có kiểm chứng và minh bạch, phân tích các vấn đề đạo đức liên quan, và đúc kết bộ 6 nguyên tắc cá nhân khi dùng AI trong học tập.",
    sections: [
      {
        title: "Mục tiêu bài tập",
        content: "Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học tập, nghiên cứu — thông qua việc nghiên cứu chính sách AI thực tế của một trường đại học, thực hành dùng AI để hoàn thành một nhiệm vụ học thuật cụ thể, và tự xây dựng bộ nguyên tắc sử dụng AI cho riêng mình."
      },
      {
        title: "Chính sách sử dụng AI của VinUniversity",
        highlights: [
          { emoji: "📌", text: "VinUniversity là một trong số ít trường tại Việt Nam công bố công khai bộ hướng dẫn riêng về AI: \"Guidelines on Student Use of Generative AI\" (VUNI.83, 05/09/2024), bổ sung cho Chính sách Liêm chính Học thuật." },
          { emoji: "👥", text: "Áp dụng cho toàn bộ sinh viên đại học và sau đại học; mỗi giảng viên quy định mức AI được phép dùng ngay trong đề cương và hướng dẫn từng bài tập." },
          { emoji: "📊", text: "Có thang đánh giá mức sử dụng AI (cải biên theo Perkins, Furze, Roe & MacVaugh, 2024), từ mức không được dùng AI đến các mức được AI hỗ trợ sâu hơn nhưng luôn cần minh bạch." },
          { emoji: "⚖️", text: "Xử lý vi phạm theo 2 cấp độ: Tier 1 — dùng AI thiếu minh bạch nhưng chưa cố ý gian lận, được giáo dục lại; Tier 2 — cố ý dùng AI để gian lận, bị báo cáo lên bộ phận quản lý học vụ." },
          { emoji: "📝", text: "Kèm mẫu \"Acknowledgement Statement\" để sinh viên khai báo công cụ AI đã dùng và mục đích sử dụng cho từng bài tập." },
        ]
      },
      {
        title: "So sánh với chính sách của các đơn vị khác",
        content: "Thông tư 49/2026 của Bộ Giáo dục và Đào tạo tập trung vào chuyển đổi số, xây dựng cơ sở dữ liệu ngành, chưa quy định chi tiết đến cấp bài tập/bài thi. Đại học Quốc gia Hà Nội (VNU) mới chính thức đưa AI vào giảng dạy từ năm học 2025-2026, hiện chủ yếu khuyến khích định hướng chung, chưa có thang đánh giá phân tầng. So với hai đơn vị này, cách tiếp cận của VinUniversity mang tính vận hành cụ thể hơn — có thang đo, quy trình xử lý vi phạm rõ ràng và mẫu khai báo minh bạch đi kèm, là mô hình các trường khác có thể tham khảo."
      },
      {
        title: "Quy trình 5 bước viết luận học thuật với AI",
        steps: [
          { step: "01", title: "Xin gợi ý dàn ý", desc: "Yêu cầu Claude gợi ý dàn ý chi tiết cho bài luận \"Vai trò của AI trong học tập của sinh viên đại học\" (600-800 từ), có mở bài, 2-3 luận điểm và kết bài; sau đó đánh giá và bổ sung thêm luận điểm về tư duy phản biện." },
          { step: "02", title: "Viết bản thảo từ dàn ý đã chỉnh", desc: "Dựa trên dàn ý đã chỉnh sửa, yêu cầu AI viết bản thảo đầy đủ, văn phong học thuật, mỗi luận điểm có ít nhất một ví dụ hoặc dẫn chứng cụ thể." },
          { step: "03", title: "Bổ sung góc nhìn phản biện", desc: "Yêu cầu AI bổ sung đoạn nêu rõ rủi ro/hạn chế khi sinh viên lạm dụng AI, kèm ví dụ cụ thể (khảo sát tại King's Business School và tại Tây Ban Nha)." },
          { step: "04", title: "Rà soát văn phong, giảm trùng lặp", desc: "Yêu cầu AI rà soát toàn bộ bài luận, chỉ ra câu lặp ý, câu dài/chưa mạch lạc, và đề xuất cách viết lại ngắn gọn hơn mà không đổi nội dung chính." },
          { step: "05", title: "Xin gợi ý khai báo minh bạch", desc: "Yêu cầu AI gợi ý đoạn Acknowledgement Statement song ngữ Việt-Anh để khai báo đã dùng AI ở những bước nào, đặt ở cuối bài luận." },
        ]
      },
      {
        title: "Vấn đề đạo đức khi dùng AI trong học thuật",
        highlights: [
          { emoji: "🚧", text: "Ranh giới hỗ trợ hợp lý và gian lận: không nằm ở việc có dùng AI hay không, mà ở việc AI hỗ trợ hay thay thế hoàn toàn tư duy, và người học có khai báo minh bạch hay không." },
          { emoji: "©️", text: "Sở hữu trí tuệ và trích dẫn: nội dung AI tạo ra khó xác minh đầy đủ nguồn gốc, nên cần xem AI là công cụ hỗ trợ cần khai báo, không phải một đồng tác giả." },
          { emoji: "📉", text: "Tác động đến phát triển kỹ năng: AI giúp rút ngắn thời gian cho việc mang tính cơ chế, nhưng nếu lạm dụng ở các kỹ năng nền tảng như viết luận, tổng hợp, phản biện, người học sẽ mất cơ hội rèn luyện chính kỹ năng đó." },
        ]
      },
      {
        title: "6 Nguyên tắc cá nhân sử dụng AI có trách nhiệm",
        highlights: [
          { emoji: "①", text: "Minh bạch trong sử dụng: luôn khai báo đã dùng AI ở bước nào, cho mục đích gì, đúng yêu cầu môn học." },
          { emoji: "②", text: "Kiểm chứng thông tin: không xem đầu ra AI là đúng tuyệt đối; luôn đối chiếu với nguồn đáng tin cậy." },
          { emoji: "③", text: "Không để AI thay thế tư duy cá nhân: AI chỉ hỗ trợ gợi ý/rà soát, quyết định nội dung và lập luận cuối cùng do bản thân thực hiện." },
          { emoji: "④", text: "Tôn trọng quyền sở hữu trí tuệ: không nhận sản phẩm AI tạo ra là hoàn toàn của riêng mình; xem AI là công cụ cần được ghi nhận." },
          { emoji: "⑤", text: "Tuân thủ quy định riêng của từng môn học/giảng viên: mỗi môn có thể cho phép mức AI khác nhau, cần hỏi lại khi chưa chắc chắn." },
          { emoji: "⑥", text: "Sử dụng có giới hạn hợp lý: ưu tiên dùng AI cho việc mang tính cơ chế (dàn ý, rà lỗi), hạn chế ở phần trực tiếp kiểm tra năng lực cốt lõi." },
        ]
      }
    ]
  }
];