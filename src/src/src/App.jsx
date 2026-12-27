import React from "react";

export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🚚 SABAH EXPRESS</h2>
        <p>نظام إدارة التوصيل السريع</p>
        <nav>
          <div className="active">🏠 لوحة التحكم</div>
          <div>📦 الطلبات</div>
          <div>🛵 المندوبون</div>
          <div>👥 الموظفون</div>
          <div>👤 العملاء</div>
          <div>💰 الحسابات</div>
          <div>📊 التقارير</div>
          <div>⚙️ الإعدادات</div>
        </nav>
      </aside>

      <main className="content">
        <header>
          <div>
            <h1>لوحة التحكم</h1>
            <p>مرحباً بك في نظام صباح للتوصيل السريع</p>
          </div>
          <span>مدير النظام 👑</span>
        </header>

        <section className="stats">
          <article><span>إجمالي الطلبات</span><h2>1,250</h2></article>
          <article><span>طلبات اليوم</span><h2>85</h2></article>
          <article><span>قيد التوصيل</span><h2>32</h2></article>
          <article><span>تم التسليم</span><h2>940</h2></article>
        </section>

        <section className="orders">
          <h2>أحدث الطلبات</h2>
          <table>
            <thead>
              <tr>
                <th>رقم الطلب</th>
                <th>اسم العميل</th>
                <th>المحافظة</th>
                <th>المبلغ</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>#1001</td><td>أحمد محمد</td><td>نينوى</td><td>25,000 د.ع</td><td>تم التسليم</td></tr>
              <tr><td>#1002</td><td>علي حسن</td><td>بغداد</td><td>35,000 د.ع</td><td>قيد التوصيل</td></tr>
              <tr><td>#1003</td><td>محمد سالم</td><td>أربيل</td><td>20,000 د.ع</td><td>جديد</td></tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
