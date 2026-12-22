// Vietnamese overrides for profile.js, keyed by id. Only translated fields are
// listed; everything else (names, links, tech tags) comes from the English
// source. When a bullet changes in profile.js, change it here too.

export const VI = {
  profile: {
    intro:
      'Software & AI Platform Engineer tại Hà Nội. Tôi xây dựng hệ thống backend NestJS & Kafka và hạ tầng AI Agent đa tenant (MCP, LLM gateway, hybrid RAG).',
    focus: 'Hệ thống phân tán, AI Agent & Microservices',
    role: 'Software & AI Platform Engineer',
    tagline: 'Backend & Hệ thống phân tán | Hạ tầng AI Agent | Full-Stack',
    location: 'Hà Nội, Việt Nam',
    availability: 'Sẵn sàng cho các vị trí Software & AI Platform Engineer',
    bio: [
      'Software & AI Platform Engineer với hơn 4 năm kinh nghiệm xây dựng Node.js/NestJS microservices, luồng sự kiện Kafka, Redis Cluster và Elasticsearch.',
      'Trực tiếp phát triển hạ tầng AI Agent trên production: MCP server đa tenant, LLM gateway đa nhà cung cấp có failover, tính phí credit và Qdrant hybrid RAG.',
      'Có khả năng phụ trách tính năng từ đầu đến cuối với React, Next.js, TypeScript, Docker và AWS.',
    ],
  },

  education: {
    utc: {
      school: 'Trường Đại học Giao thông Vận tải (UTC)',
      degree: 'Cử nhân Công nghệ Thông tin',
      note: 'Tốt nghiệp loại Khá',
    },
    fpt: {
      school: 'Cao đẳng FPT Polytechnic',
      degree: 'Cao đẳng Lập trình Mobile',
      note: 'Tốt nghiệp loại Giỏi',
    },
  },

  skills: {
    programming: {
      label: 'Ngôn ngữ lập trình',
      summary:
        'Các ngôn ngữ đã dùng trên production cho backend, frontend, cơ sở dữ liệu và smart contract.',
    },
    backend: {
      label: 'Backend & Hệ thống phân tán',
      summary:
        'Hơn 4 năm xây dựng API production và hệ thống phân tán với Node.js và TypeScript, sử dụng NestJS microservices, Kafka (Saga/CQRS), WebSocket và BullMQ.',
    },
    ai: {
      label: 'Hạ tầng AI / LLM & Agent',
      summary:
        'Phát triển nền tảng AI trên production: MCP server đa tenant, LLM gateway tự host đa nhà cung cấp có failover, hybrid RAG, tính credit và guardrails.',
    },
    data: {
      label: 'Cơ sở dữ liệu, Caching & Tìm kiếm',
      summary:
        'Lưu trữ SQL và NoSQL, Redis Cluster caching và đồng bộ tìm kiếm thời gian thực với Elasticsearch, OpenSearch.',
    },
    aitools: {
      label: 'Công cụ lập trình AI',
      summary:
        'Dùng coding CLI và trợ lý AI hằng ngày cho lập trình, refactor, review code và viết test.',
    },
    devops: {
      label: 'DevOps & Đám mây',
      summary:
        'Triển khai bằng Docker, tự động hoá CI/CD qua GitHub Actions và GitLab Runner, vận hành AWS và Nginx.',
    },
    frontend: {
      label: 'Frontend & Web',
      summary:
        'Giao diện SPA và SSR type-safe với React và Next.js: trang quản trị, dashboard giám sát và Embed SDK.',
    },
    blockchain: {
      label: 'Blockchain / Web3',
      summary:
        'Triển khai smart contract trên BNB Chain và Aptos/Movement, xác thực nhận thưởng bằng Merkle-proof kết hợp worker trả thưởng.',
    },
    languages: {
      label: 'Ngoại ngữ',
      summary:
        'Sử dụng tiếng Anh tốt trong đọc tài liệu kỹ thuật, review code và trao đổi công việc.',
      items: ['Tiếng Anh (Đọc hiểu & giao tiếp công việc tốt)'],
    },
  },

  projects: {
    sotaagents: {
      sub: 'Nền tảng AI Workspace đa tenant cho doanh nghiệp',
      role: 'Software & AI Platform Engineer',
      duties: [
        'Phụ trách kiến trúc lõi của nền tảng agent cho hơn 10 doanh nghiệp.',
        'Xây dựng MCP server hai chiều, danh mục tool động của app và tính credit theo lượt.',
        'Đảm bảo bảo mật đa tenant: phân quyền theo manifest, RBAC theo workspace và audit log.',
        'Phát triển backend NestJS và frontend React/Next.js trên AWS và Docker.',
      ],
      summary:
        'Nền tảng AI workspace đa tenant cho hơn 10 doanh nghiệp, tích hợp Claude, GPT, Gemini với hybrid RAG, app cài thêm và công cụ MCP hai chiều.',
      metrics: [
        { value: '10+ tổ chức', label: 'Cô lập đa tenant & đối soát' },
        { value: 'MCP 2 chiều', label: 'Kết nối tool vào & ra' },
        { value: '60s HMAC', label: 'Ticket nhúng dùng một lần' },
      ],
      highlights: [
        {
          title: 'Chat đa model',
          text: 'Claude, GPT và Gemini trong cùng một workspace. Admin chọn model nào tổ chức được dùng và đặt mặc định.',
        },
        {
          title: 'Trả lời có căn cứ',
          text: 'Knowledge Base kết hợp tìm kiếm vector và full-text, kèm trích dẫn nguồn. Đồng bộ từ Drive, OneDrive và SharePoint.',
        },
        {
          title: 'Nền tảng app',
          text: 'App có phiên bản, bổ sung tool, skill và UI qua manifest, chạy trên backend riêng theo luồng Staging -> Production -> App Store.',
        },
        {
          title: 'MCP hai chiều',
          text: 'Workspace kết nối MCP server như Linear, Notion, Slack, GitHub; agent bên ngoài cũng gọi được tool của nền tảng qua MCP.',
        },
        {
          title: 'Guardrails',
          text: 'Chặn prompt injection và jailbreak, che dữ liệu cá nhân, kiểm duyệt đầu ra của tool và tài liệu trước khi đưa vào model.',
        },
        {
          title: 'Nhúng ở mọi nơi',
          text: 'Chat widget công khai hoặc Embed SDK chạy trong cổng đối tác với ticket ký HMAC dùng một lần, hiệu lực 60 giây.',
        },
        {
          title: 'Xuất file văn phòng',
          text: 'Tạo file Word, Excel, PDF, PowerPoint, sơ đồ, hình ảnh và trang web nhỏ ngay từ tin nhắn chat.',
        },
        {
          title: 'Quản trị doanh nghiệp',
          text: 'Tổ chức và workspace có phân quyền theo vai trò, tính credit theo lượt và audit log.',
        },
      ],
      bullets: [
        'Xây dựng MCP server đa tenant cung cấp Qdrant hybrid RAG và danh mục tool động của app cho hơn 10 doanh nghiệp.',
        'Phát triển hệ thống tính credit theo lượt chat, ghi nhận mức dùng model, truy xuất RAG và hỗ trợ xuất CSV đối soát.',
        'Bảo mật sandbox cho app bên thứ ba bằng phân quyền theo manifest, ticket nhúng ký HMAC 60 giây và kiểm tra schema tool.',
        'Xây dựng luồng xoá dữ liệu tổ chức đồng bộ qua workspace, hội thoại, MCP và sổ cái thanh toán kèm audit log và RBAC.',
      ],
    },
    'llm-gateway': {
      org: 'SotaTek JSC · Dự án nội bộ',
      sub: 'LLM Gateway nội bộ đa nhà cung cấp',
      role: 'Tác giả & Phát triển chính',
      duties: [
        'Thiết kế, triển khai và vận hành kiến trúc LLM gateway nội bộ đa nhà cung cấp.',
        'Xây dựng cả gateway NestJS lẫn trang web giám sát bằng React.',
        'Tự động hoá kiểm tra CI và đóng gói Docker image phục vụ triển khai nội bộ.',
      ],
      features: [
        'Một endpoint cung cấp API tương thích OpenAI, Anthropic và Gemini.',
        'Định tuyến model bằng regex và tự phát hiện model trên 4 upstream.',
        'Pool credential với round-robin/sticky, cooldown khi gặp 429 và failover giữa các nhà cung cấp.',
        'API key RBAC được băm, kiểm tra qua cache trong RAM.',
        'Web console tích hợp xem hạn mức và lưu lượng trực tiếp.',
      ],
      summary:
        'Gateway NestJS + Fastify nội bộ cung cấp API chuẩn OpenAI, Anthropic và Gemini cho 4 nhà cung cấp LLM với định tuyến regex và tự động failover.',
      metrics: [
        { value: '4 nhà cung cấp', label: 'OpenAI, Claude, Gemini & Copilot' },
        { value: 'Cache <1ms', label: 'Xác thực RBAC key trên RAM' },
        { value: 'Failover 429', label: 'Cooldown & xoay vòng OAuth pool' },
      ],
      bullets: [
        'Xây dựng LLM proxy bằng NestJS (Fastify) hợp nhất OpenAI, Claude, Gemini và GitHub Copilot sau API chuẩn với độ trễ định tuyến <5ms.',
        'Triển khai pool tài khoản với điều phối round-robin/sticky, tự làm mới OAuth, cooldown khi gặp 429 và failover sang nhà cung cấp khác.',
        'Phát triển quản lý API key băm có phân quyền RBAC trên SQLite/TypeORM (cache xác thực <1ms trên RAM) và web console React xem lưu lượng.',
        'Tự động hoá kiểm tra kiểu, migration check và đóng gói Docker multi-stage cho triển khai nội bộ.',
      ],
    },
    careerviet: {
      sub: 'Nền tảng tuyển dụng (Chuyển đổi Microservices)',
      role: 'Backend Engineer',
      duties: [
        'Phụ trách chuyển đổi kiểu strangler-fig từ monolith PHP sang NestJS microservices.',
        'Xác định ranh giới service và xây dựng các backend service sau Kong Gateway.',
        'Triển khai luồng Kafka Saga, chuyển Solr sang Elasticsearch và cache Redis Cluster.',
      ],
      features: [
        'Tìm kiếm việc làm trên Elasticsearch, đồng bộ thời gian thực với ba cơ sở dữ liệu.',
        'Tin tuyển dụng và hồ sơ ứng tuyển cho ứng viên và nhà tuyển dụng.',
        'Giữ nhất quán dữ liệu giữa PostgreSQL, MongoDB và Oracle bằng Saga.',
        'Định tuyến API và giới hạn lưu lượng tập trung qua Kong Gateway.',
      ],
      summary:
        'Chuyển đổi hệ thống PHP monolith sang hơn 12 NestJS microservices phục vụ hơn 5 triệu ứng viên, 25.000+ doanh nghiệp và 2 triệu+ tin tuyển dụng mỗi năm.',
      metrics: [
        { value: '12+ services', label: 'Tách miền phía sau Kong Gateway' },
        { value: 'Nhanh hơn ~35%', label: 'Truy vấn p95 trên Elasticsearch' },
        { value: 'Giảm ~40% đọc', label: 'Giảm tải DB chính qua Redis Cluster' },
      ],
      bullets: [
        'Tách hệ thống PHP monolith sang hơn 12 NestJS microservices sau Kong Gateway cho hơn 5 triệu ứng viên và 25.000+ doanh nghiệp.',
        'Triển khai luồng Kafka Saga giữ nhất quán ghi giữa PostgreSQL, MongoDB và Oracle PL/SQL mà không khoá chéo DB.',
        'Chuyển tìm kiếm việc làm từ Apache Solr sang Elasticsearch với đồng bộ thời gian thực, giảm ~35% độ trễ p95.',
        'Triển khai cache Redis Cluster và giới hạn lưu lượng tại Kong, giảm ~40% tải đọc lặp lại lên DB chính.',
      ],
    },
    acanet: {
      sub: 'SocialFi & Telegram MiniApp',
      role: 'Full-Stack & Blockchain Engineer',
      duties: [
        'Phụ trách toàn bộ backend và smart contract từ đầu đến cuối.',
        'Xây dựng Telegram MiniApp bằng Next.js và API NestJS phía sau.',
        'Viết và triển khai smart contract Solidity (BNB Chain) và Move (Aptos/Movement).',
      ],
      features: [
        'Đăng nhập Telegram MiniApp bằng initData có chữ ký.',
        'Bảng tin xã hội, nhiệm vụ (quest) và giới thiệu nhiều tầng.',
        'Trả thưởng token theo lô, lọc anti-sybil và sổ cái điểm sang ACN.',
        'Nhận airdrop on-chain bằng Merkle proof, cập nhật trạng thái trực tiếp qua WebSocket.',
      ],
      award: 'Á quân, Movement Olympus Hackathon',
      summary:
        'Ứng dụng SocialFi và Telegram MiniApp vận hành chiến dịch airdrop ACN với nhiệm vụ, giới thiệu nhiều tầng và nhận thưởng Merkle-proof trên BNB Chain và Aptos/Movement.',
      bullets: [
        'Xây dựng backend SocialFi và Telegram MiniApp (NestJS, Next.js, PostgreSQL, OpenSearch) với xác thực initData, nhiệm vụ và giới thiệu nhiều tầng.',
        'Triển khai hàng đợi Bull/Redis chống trùng lặp để trả thưởng theo lô, lọc anti-sybil và cập nhật trạng thái nhận thưởng qua WebSocket.',
        'Viết và triển khai smart contract Solidity (BNB Chain) và Move (Aptos/Movement) dùng Merkle proof giúp giảm phí gas khi nhận thưởng.',
      ],
    },
    boffice: {
      sub: 'Phần mềm quản trị doanh nghiệp',
      role: 'Backend Engineer',
      duties: [
        'Phát triển các backend service cho module tuyển dụng, chấm công và tài liệu.',
        'Viết tài liệu API OpenAPI/Swagger và thông báo qua WebSocket.',
        'Tự động hoá triển khai bằng Docker, Nginx và GitLab CI/CD trên server Linux.',
      ],
      features: [
        'Quản lý tuyển dụng.',
        'Chấm công.',
        'Quy trình xử lý tài liệu.',
        'Thông báo thời gian thực.',
      ],
      summary:
        'Hệ thống backend ERP đa phân hệ (tuyển dụng, chấm công, tài liệu) cho doanh nghiệp trong và ngoài nước.',
      bullets: [
        'Phát triển các phân hệ backend NestJS, MySQL, Redis cho tuyển dụng, chấm công và quản lý tài liệu kèm thông báo WebSocket.',
        'Thiết lập Docker, Nginx và GitLab CI/CD để tự động hoá triển khai lên máy chủ Linux.',
      ],
    },
    bvote: {
      sub: 'Nền tảng bỏ phiếu cổ đông trực tuyến',
      role: 'Full-Stack Engineer',
      duties: [
        'Xây dựng cả API Node.js/Express lẫn frontend React.',
        'Triển khai phân quyền RBAC và quy trình bỏ phiếu lưu vết kiểm toán.',
        'Thiết lập kiểm phiếu trực tiếp bằng Socket.io + Redis và triển khai với Docker, Nginx, GitLab Runner.',
      ],
      features: [
        'Biểu quyết trực tuyến Đại hội đồng cổ đông (GMS).',
        'Kiểm phiếu thời gian thực.',
        'Phân quyền cho cổ đông và ban tổ chức.',
        'Lưu vết phiếu bầu kiểm toán.',
      ],
      summary:
        'Nền tảng bỏ phiếu và kiểm phiếu Đại hội đồng cổ đông trực tuyến thời gian thực.',
      bullets: [
        'Xây dựng hệ thống bỏ phiếu ĐHĐCĐ trực tuyến bằng Node.js, Express, MongoDB và React với phân quyền RBAC và lưu vết kiểm toán.',
        'Triển khai kiểm phiếu trực tiếp qua Socket.io + Redis và tự động phát hành bằng Docker, Nginx, GitLab Runner.',
      ],
    },
  },

  experience: {
    sotatek: {
      role: 'Software & AI Platform Engineer',
      projectLabel: 'Kiến trúc SotaAgents',
      summary:
        'Phát triển và vận hành nền tảng AI đa tenant SotaAgents cho hơn 10 doanh nghiệp, cùng các hệ thống NestJS/React cho khách hàng Nhật Bản.',
      bullets: [
        'Xây dựng MCP server đa tenant cho SotaAgents (10+ doanh nghiệp) cung cấp Qdrant hybrid RAG và danh mục tool động của app.',
        'Phát triển hệ thống tính credit theo lượt chat, ghi nhận mức dùng model, truy xuất RAG và xuất CSV đối soát tài chính.',
        'Bảo mật các app backend bên thứ ba bằng phân quyền manifest, ticket nhúng ký HMAC 60 giây, RBAC theo workspace và xoá dữ liệu đồng bộ.',
        'Phát triển dịch vụ NestJS và React/Next.js trên AWS và Docker cho khách hàng doanh nghiệp Nhật Bản theo chuẩn OpenAPI.',
      ],
    },
    igbsoft: {
      role: 'Backend Engineer',
      note: 'Hợp đồng dự án',
      projectLabel: 'Chuyển đổi CareerViet',
      summary:
        'Phụ trách chuyển đổi CareerViet từ PHP monolith sang hơn 12 NestJS microservices sau Kong Gateway, giảm ~35% độ trễ tìm kiếm p95 và ~40% tải đọc DB chính.',
      bullets: [
        'Phụ trách chuyển đổi hệ thống PHP monolith của CareerViet sang hơn 12 NestJS microservices sau Kong Gateway (5M+ ứng viên, 25K+ doanh nghiệp).',
        'Triển khai luồng Kafka Saga giữ nhất quán dữ liệu giữa PostgreSQL, MongoDB và Oracle PL/SQL khi tải ghi cao.',
        'Chuyển tìm kiếm việc làm từ Apache Solr sang Elasticsearch với đồng bộ thời gian thực, giảm ~35% độ trễ p95.',
        'Bổ sung cache Redis Cluster và giới hạn lưu lượng tại Kong, giảm ~40% tải truy vấn đọc lặp lại lên DB chính.',
      ],
    },
    dath: {
      role: 'Full-Stack & Blockchain Engineer',
      note: 'Hợp đồng dự án',
      projectLabel: 'Hệ thống Acanet',
      award: 'Á quân, Movement Olympus Hackathon',
      summary:
        'Phụ trách backend và smart contract cho Acanet (SocialFi & Telegram MiniApp) trên BNB Chain và Aptos/Movement. Đạt giải Á quân Movement Olympus Hackathon.',
      bullets: [
        'Xây dựng backend và Telegram MiniApp cho Acanet (NestJS, Next.js, PostgreSQL, OpenSearch) với xác thực initData, nhiệm vụ và giới thiệu nhiều tầng.',
        'Triển khai hàng đợi trả thưởng Bull/Redis chống trùng lặp, lọc anti-sybil và cập nhật trạng thái nhận thưởng trực tiếp qua WebSocket.',
        'Viết và triển khai smart contract Solidity (BNB Chain) và Move (Aptos/Movement) xác thực Merkle proof để giảm phí gas.',
      ],
    },
    bytesoft: {
      role: 'Backend Engineer',
      projectLabel: 'BOffice & Bvote',
      summary:
        'Xây dựng backend ERP (BOffice) và nền tảng bỏ phiếu cổ đông trực tuyến (Bvote) với NestJS, Node.js, MySQL, MongoDB, Redis và GitLab CI/CD.',
      bullets: [
        'Phát triển các phân hệ backend cho BOffice ERP (tuyển dụng, chấm công, tài liệu) bằng NestJS, MySQL, Redis và WebSocket.',
        'Xây dựng Bvote, nền tảng bỏ phiếu cổ đông trực tuyến (Node.js, Express, MongoDB, React) với RBAC và kiểm phiếu trực tiếp qua Socket.io + Redis.',
        'Chuẩn hoá tài liệu API REST/GraphQL và tự động hoá triển khai Linux bằng Docker, Nginx và GitLab CI/CD.',
      ],
    },
  },

  awards: {
    olympus: {
      title: 'Á quân, Movement Olympus Hackathon',
      subtitle: 'Movement Labs (Hệ sinh thái Web3 & Move toàn cầu)',
    },
  },
};
