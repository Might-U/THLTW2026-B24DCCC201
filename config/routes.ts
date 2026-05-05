export default [
  {
    path: '/user',
    layout: false,
    routes: [
      { path: '/user/login', layout: false, name: 'login', component: './user/Login' },
      { path: '/user', redirect: '/user/login' },
    ],
  },
  {
    path: '/dashboard',
    name: 'Trang chủ',
    component: './TrangChu',
    icon: 'HomeOutlined',
  },
  { 
    path: '/ktgk', 
    name: 'Kiểm tra giữa kỳ', 
    icon: 'BookOutlined', 
    component: './KTGK_CourseManagement/index' 
  },
  {
    path: '/bai-thuc-hanh',
    name: 'Bài Thực Hành',
    icon: 'ExperimentOutlined',
    routes: [
      {
        path: '/bai-thuc-hanh/th01',
        name: 'TH01 - Cơ bản',
        icon: 'EditOutlined',
        routes: [
          { path: '/bai-thuc-hanh/th01/doan-so', name: 'Đoán Số', component: './Bai1' },
          { path: '/bai-thuc-hanh/th01/quan-ly-hoc-tap', name: 'Quản Lý Học Tập', component: './Bai2' },
        ],
      },
      {
        path: '/bai-thuc-hanh/th02',
        name: 'TH02 - Logic & Games',
        icon: 'TrophyOutlined',
        routes: [
          { path: '/bai-thuc-hanh/th02/oan-tu-ti', name: 'Oẳn Tù Tì', component: './BT2_Bai1' },
          { path: '/bai-thuc-hanh/th02/ngan-hang-cau-hoi', name: 'Ngân hàng câu hỏi', component: './BT2_Bai2' },
        ],
      },
      { path: '/bai-thuc-hanh/th03', name: 'TH03 - Đặt Lịch Hẹn', icon: 'CalendarOutlined', component: './TH03_Booking/index' },
      { path: '/bai-thuc-hanh/th04', name: 'TH04 - Quản lý Văn bằng', icon: 'SolutionOutlined', component: './TH04_VanBang/index' },
      { path: '/bai-thuc-hanh/th05', name: 'TH05 - Quản lý Câu lạc bộ', icon: 'TeamOutlined', component: './TH05_CLB/index' },
      { path: '/bai-thuc-hanh/th06', name: 'TH06 - Kế hoạch Du lịch', icon: 'CompassOutlined', component: './TH06_TravelPlan/index' },
      {
        path: '/bai-thuc-hanh/th07',
        name: 'TH07 - Blog Cá Nhân',
        icon: 'ReadOutlined',
        routes: [
          { path: '/bai-thuc-hanh/th07', redirect: '/bai-thuc-hanh/th07/home' },
          { path: '/bai-thuc-hanh/th07/home', name: 'Trang chủ Blog', component: './TH07_Blog/Home' },
          { path: '/bai-thuc-hanh/th07/about', name: 'Giới thiệu', component: './TH07_Blog/About' },
          { path: '/bai-thuc-hanh/th07/admin', name: 'Quản trị Blog', component: './TH07_Blog/Admin' },
          { path: '/bai-thuc-hanh/th07/post/:id', name: 'Chi tiết bài viết', component: './TH07_Blog/PostDetail', hideInMenu: true },
        ]
      },
      {
        path: '/bai-thuc-hanh/th08',
        name: 'TH08 - Sức Khỏe & Thể Dục',
        icon: 'HeartOutlined',
        routes: [
          { path: '/bai-thuc-hanh/th08', redirect: '/bai-thuc-hanh/th08/dashboard' },
          { path: '/bai-thuc-hanh/th08/dashboard', name: 'Dashboard', component: './TH08_HealthTracker/DashBoard' },
          { path: '/bai-thuc-hanh/th08/workout', name: 'Nhật ký tập luyện', component: './TH08_HealthTracker/WorkoutLog' },
          { path: '/bai-thuc-hanh/th08/health', name: 'Chỉ số sức khỏe', component: './TH08_HealthTracker/HealthStats' },
          { path: '/bai-thuc-hanh/th08/goals', name: 'Quản lý mục tiêu', component: './TH08_HealthTracker/Goals' },
          { path: '/bai-thuc-hanh/th08/library', name: 'Thư viện bài tập', component: './TH08_HealthTracker/Library' },
        ]
      },
      {
        path: '/bai-thuc-hanh/th09',
        name: 'TH09 - Kanban Board',
        icon: 'ProjectOutlined',
        routes: [
          { path: '/bai-thuc-hanh/th09', redirect: '/bai-thuc-hanh/th09/dashboard' },
          { path: '/bai-thuc-hanh/th09/dashboard', name: 'Dashboard', component: './TH09_Kanban/Dashboard' },
          { path: '/bai-thuc-hanh/th09/board', name: 'Kanban Board', component: './TH09_Kanban/KanbanBoard' },
          { path: '/bai-thuc-hanh/th09/list', name: 'Danh sách Task', component: './TH09_Kanban/TaskList' },
        ]
      },
    ],
  },
  { path: '/products', name: 'Quản lý sản phẩm', icon: 'ShopOutlined', component: './products' },
  { path: '/', redirect: '/dashboard' },
  { component: './exception/404' },
];