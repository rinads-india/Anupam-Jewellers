/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Collections } from './components/Collections';
import { ProductDetail } from './components/ProductDetail';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { AdminLayout, AdminDashboard } from './components/Admin';
import { AdminInventory, AdminCreateProduct } from './components/AdminProduct';
import { UserProfile, OrderHistory, OrderDetails } from './components/UserAccount';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-grow">
          <Routes>
            {/* Public Storefront Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />

            {/* Profile / Account Routes */}
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/profile/orders" element={<OrderHistory />} />
            <Route path="/profile/wishlist" element={<div className="pt-32 px-8">Wishlist coming soon...</div>} />
            <Route path="/order/:id" element={<OrderDetails />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
            <Route path="/admin/products" element={<AdminLayout><AdminInventory /></AdminLayout>} />
            <Route path="/admin/products/new" element={<AdminLayout><AdminCreateProduct /></AdminLayout>} />
            <Route path="/admin/orders" element={<AdminLayout><div className="text-4xl font-serif text-brand-gold">Order Management coming soon...</div></AdminLayout>} />
            <Route path="/admin/customers" element={<AdminLayout><div className="text-4xl font-serif text-brand-gold">Customer Management coming soon...</div></AdminLayout>} />
            <Route path="/admin/content" element={<AdminLayout><div className="text-4xl font-serif text-brand-gold">Content Management coming soon...</div></AdminLayout>} />
            <Route path="/admin/settings" element={<AdminLayout><div className="text-4xl font-serif text-brand-gold">Site Settings coming soon...</div></AdminLayout>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
