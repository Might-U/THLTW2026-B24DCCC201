export default [
    {
        path: '/user',
        layout: false,
        routes: [
            {
                path: '/user/login',
                layout: false,
                name: 'login',
                component: './user/Login',
            },
            {
                path: '/user',
                redirect: '/user/login',
            },
        ],
    },

    ///////////////////////////////////
    // DEFAULT MENU
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: './TrangChu',
        icon: 'HomeOutlined',
    },
    // --- ĐÂY LÀ ĐOẠN MÌNH THÊM VÀO ---
    {
        path: '/products',
        name: 'Quản lý sản phẩm',
        icon: 'ShopOutlined',
        component: './products',
    },
    // --------------------------------
    {
        path: '/gioi-thieu',
        name: 'About',
        component: './TienIch/GioiThieu',
        hideInMenu: true,
    },
    {
        path: '/random-user',
        name: 'RandomUser',
        component: './RandomUser',
        icon: 'ArrowsAltOutlined',
    },
    {
        path: '/todo-list',
        name: 'TodoList',
        icon: 'OrderedListOutlined',
        component: './TodoList',
    },

    // --- BÀI THỰC HÀNH 01 ---
    {
        path: '/bai-1',
        name: 'Bài 1: Đoán Số',
        icon: 'QuestionOutlined', // Icon dấu hỏi cho hợp trò chơi đoán số
        component: './Bai1',
    },
    {
        path: '/bai-2',
        name: 'Bài 2: Quản Lý Học Tập',
        icon: 'BookOutlined',     // Icon quyển sách cho quản lý học tập
        component: './Bai2',
    },
    // -------------------------

    {
    path: '/bt2-bai1',
    name: 'BT2 - Oẳn Tù Tì',
    component: './BT2_Bai1',
    },
    {
    path: '/bt2-bai2',
    name: 'BT2 - Ngân hàng câu hỏi',
    component: './BT2_Bai2',
    },

    {
    path: '/th03-booking',
    name: 'TH03 - Đặt Lịch Hẹn', // Tên hiện trên Menu
    icon: 'calendar',
    component: './TH03_Booking/index', // Đường dẫn tới file index.tsx
    },
    
    // DANH MUC HE THONG
    {
        path: '/notification',
        routes: [
            {
                path: './subscribe',
                exact: true,
                component: './ThongBao/Subscribe',
            },
            {
                path: './check',
                exact: true,
                component: './ThongBao/Check',
            },
            {
                path: './',
                exact: true,
                component: './ThongBao/NotifOneSignal',
            },
        ],
        layout: false,
        hideInMenu: true,
    },
    {
        path: '/',
        redirect: '/dashboard', // Chỉnh lại để khi vào trang chủ nó nhảy vào Dashboard luôn
    },
    {
        path: '/403',
        component: './exception/403/403Page',
        layout: false,
    },
    {
        path: '/hold-on',
        component: './exception/DangCapNhat',
        layout: false,
    },
    {
        component: './exception/404',
    },
];