# Getting Started with Create React App

# 📅 Event Master - Ứng dụng Quản lý Sự kiện

Ứng dụng web hiện đại để quản lý sự kiện và lịch trình, được xây dựng với React và Bootstrap.

## ✨ Tính năng

- ✅ **Quản lý sự kiện**: Thêm, sửa, xóa sự kiện dễ dàng
- 📅 **Hiển thị lịch trình**: Xem sự kiện theo dạng Timeline hoặc Grid
- 🔍 **Tìm kiếm & Lọc**: Tìm kiếm theo tên/mô tả và lọc theo thời gian (Hôm nay, Sắp diễn ra, Đã qua)
- ⏰ **Quản lý thời gian**: Thêm ngày và giờ cho mỗi sự kiện
- 🎨 **Giao diện hiện đại**: UI/UX đẹp mắt với hiệu ứng mượt mà
- 🔐 **Xác thực người dùng**: Đăng nhập/đăng xuất an toàn
- 💾 **Lưu trữ dữ liệu**: Sử dụng JSON Server để lưu trữ dữ liệu
- 🔔 **Thông báo**: Hiển thị thông báo khi thêm/sửa/xóa sự kiện
- ⚠️ **Xác nhận xóa**: Modal xác nhận trước khi xóa sự kiện

## 🚀 Cài đặt

### Yêu cầu
- Node.js (v14 trở lên)
- npm hoặc yarn

### Các bước cài đặt

1. Clone repository hoặc tải về dự án

2. Cài đặt dependencies:
```bash
npm install
```

3. Cài đặt concurrently (nếu chưa có):
```bash
npm install --save-dev concurrently
```

## 🎯 Chạy ứng dụng

### Chạy riêng lẻ

**Chạy JSON Server (Backend):**
```bash
npm run server
```
Server sẽ chạy tại: http://localhost:9999

**Chạy React App (Frontend):**
```bash
npm start
```
App sẽ mở tại: http://localhost:3000

### Chạy đồng thời (Khuyến nghị)

```bash
npm run dev
```

Lệnh này sẽ chạy cả JSON Server và React App cùng lúc.

## 🔑 Đăng nhập

Sử dụng tài khoản mặc định:
- **Email**: admin@gmail.com
- **Password**: 123456

## 📖 Hướng dẫn sử dụng

### 1. Thêm sự kiện mới
- Điền thông tin vào form bên trái
- Nhập tên sự kiện, ngày, thời gian (tùy chọn), và mô tả
- Click "Thêm mới"

### 2. Sửa sự kiện
- Click nút "Sửa" trên sự kiện muốn chỉnh sửa
- Form sẽ tự động điền thông tin
- Chỉnh sửa và click "Cập nhật"
- Click "Hủy" để hủy chỉnh sửa

### 3. Xóa sự kiện
- Click nút "Xóa" trên sự kiện
- Xác nhận trong modal popup
- Sự kiện sẽ bị xóa vĩnh viễn

### 4. Tìm kiếm sự kiện
- Sử dụng ô tìm kiếm ở trên cùng
- Nhập tên hoặc mô tả sự kiện
- Kết quả tự động lọc

### 5. Lọc sự kiện
- Chọn bộ lọc: "Tất cả", "Hôm nay", "Sắp diễn ra", hoặc "Đã qua"
- Danh sách sẽ tự động cập nhật

### 6. Chuyển đổi chế độ xem
- **Timeline**: Xem sự kiện theo thứ tự thời gian với đường timeline
- **Grid**: Xem sự kiện dạng lưới với thẻ card

## 🛠️ Công nghệ sử dụng

- **React 19** - Thư viện UI
- **React Router** - Điều hướng
- **React Bootstrap** - UI Components
- **Bootstrap 5** - CSS Framework
- **Axios** - HTTP Client
- **JSON Server** - Mock REST API
- **React Bootstrap Icons** - Icons

## 📁 Cấu trúc dự án

```
event-master/
├── public/
│   ├── images/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── EventCalendar.jsx    # Component hiển thị lịch
│   │   ├── EventForm.jsx         # Form thêm/sửa sự kiện
│   │   ├── EventList.jsx         # Danh sách sự kiện (table)
│   │   └── EventItem.jsx         # Item sự kiện đơn lẻ
│   ├── pages/
│   │   ├── EventPage.jsx         # Trang chính quản lý sự kiện
│   │   └── Login.jsx             # Trang đăng nhập
│   ├── statics/
│   │   ├── App.css               # CSS toàn cục
│   │   ├── EventCalendar.css     # CSS cho calendar
│   │   └── Login.css             # CSS cho login
│   ├── App.js                    # Component chính
│   └── index.js                  # Entry point
├── db.json                       # Database JSON
└── package.json
```

## 🎨 Tính năng nổi bật

### Timeline View
- Hiển thị sự kiện theo trục thời gian
- Phân biệt màu sắc: Hôm nay (xanh lá), Sắp tới (xanh dương), Đã qua (xám)
- Animation mượt mà khi hover

### Grid View
- Hiển thị sự kiện dạng thẻ card
- Responsive trên mọi thiết bị
- Badge hiển thị ngày tháng rõ ràng

### Thông báo thông minh
- Thông báo thành công khi thêm/sửa/xóa
- Tự động ẩn sau 3 giây
- Animation mượt mà

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
