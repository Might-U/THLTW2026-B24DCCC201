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
                ]
            },
            {
                path: '/bai-thuc-hanh/th02',
                name: 'TH02 - Logic & Games',
                icon: 'TrophyOutlined',
                routes: [
                    { path: '/bai-thuc-hanh/th02/oan-tu-ti', name: 'Oẳn Tù Tì', component: './BT2_Bai1' },
                    { path: '/bai-thuc-hanh/th02/ngan-hang-cau-hoi', name: 'Ngân hàng câu hỏi', component: './BT2_Bai2' },
                ]
            },
            { path: '/bai-thuc-hanh/th03', name: 'TH03 - Đặt Lịch Hẹn', icon: 'CalendarOutlined', component: './TH03_Booking/index' },
            { path: '/bai-thuc-hanh/th04', name: 'TH04 - Quản lý Văn bằng', icon: 'SolutionOutlined', component: './TH04_VanBang/index' },

            { 
                path: '/bai-thuc-hanh/th05', 
                name: 'TH05 - Quản lý Câu lạc bộ', 
                icon: 'TeamOutlined', 
                component: './TH05_CLB/index' 
            },
        ]
    },
    { path: '/products', name: 'Quản lý sản phẩm', icon: 'ShopOutlined', component: './products' },
    { path: '/', redirect: '/dashboard' },
    { component: './exception/404' },
];