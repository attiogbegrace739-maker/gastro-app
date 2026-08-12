import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from './ProtectedRoute';
import RoleProtectedRoute from './RoleProtectedRoute';
import Home from '../pages/home/Home';
import Restaurants from '../pages/restaurant/Restaurants';
import RestaurantDetail from '../pages/restaurant/RestaurantDetail';
import RestaurateurDashboard from '../pages/restaurant/RestaurateurDashboard';
import ManageDishes from '../pages/restaurant/ManageDishes';
import ManageStocks from '../pages/restaurant/ManageStocks';
import ManageHours from '../pages/restaurant/ManageHours';
import CreateRestaurant from '../pages/restaurant/CreateRestaurant';
import EditRestaurant from '../pages/restaurant/EditRestaurant';
import ManageOrders from '../pages/restaurant/ManageOrders';
import ManageReservations from '../pages/restaurant/ManageReservations';
import Statistics from '../pages/restaurant/Statistics';
import Menus from '../pages/restaurant/Menus';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ResetPassword from '../pages/auth/ResetPassword';
import EmailVerification from '../pages/auth/EmailVerification';
import Contact from '../pages/home/Contact';
import About from '../pages/home/About';
import Dashboard from '../pages/client/Dashboard';
import Profile from '../pages/client/Profile';
import Cart from '../pages/client/Cart';
import Checkout from '../pages/client/Checkout';
import CheckoutSuccess from '../pages/client/CheckoutSuccess';
import Orders from '../pages/client/Orders';
import OrderDetail from '../pages/client/OrderDetail';
import Reservations from '../pages/client/Reservations';
import Favorites from '../pages/client/Favorites';
import DeliveryDashboard from '../pages/delivery/DeliveryDashboard';
import AvailableOrders from '../pages/delivery/AvailableOrders';
import MyDeliveries from '../pages/delivery/MyDeliveries';
import DeliveryHistory from '../pages/delivery/DeliveryHistory';
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageUsers from '../pages/admin/ManageUsers';
import ManageRestaurants from '../pages/admin/ManageRestaurants';
import AdminOrders from '../pages/admin/AdminOrders';
import Payments from '../pages/admin/Payments';
import AdminStatistics from '../pages/admin/AdminStatistics';
import Settings from '../pages/admin/Settings';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="restaurants" element={<Restaurants />} />
        <Route path="restaurants/:id" element={<RestaurantDetail />} />
        <Route path="menus" element={<Menus />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="verify-email" element={<EmailVerification />} />
        <Route path="contact" element={<Contact />} />
        <Route path="about" element={<About />} />
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="cart" element={<Cart />} />
        <Route
          path="checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
  path="checkout/success"
  element={
    <ProtectedRoute>
      <CheckoutSuccess />
    </ProtectedRoute>
  }
/>
        <Route
          path="orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
  path="orders/:id"
  element={
    <ProtectedRoute>
      <OrderDetail />
    </ProtectedRoute>
  }
/>
        <Route
          path="reservations"
          element={
            <ProtectedRoute>
              <Reservations />
            </ProtectedRoute>
          }
        />
        <Route
  path="favorites"
  element={
    <ProtectedRoute>
      <Favorites />
    </ProtectedRoute>
  }
/>
        <Route
          path="restaurateur"
          element={
            <RoleProtectedRoute allowedRoles={['restaurateur']}>
              <RestaurateurDashboard />
            </RoleProtectedRoute>
          }
        />
        <Route
  path="restaurateur/creer"
  element={
    <RoleProtectedRoute allowedRoles={['restaurateur']}>
      <CreateRestaurant />
    </RoleProtectedRoute>
  }
/>
<Route
  path="restaurateur/modifier"
  element={
    <RoleProtectedRoute allowedRoles={['restaurateur']}>
      <EditRestaurant />
    </RoleProtectedRoute>
  }
/>

        <Route
          path="restaurateur/plats"
          element={
            <RoleProtectedRoute allowedRoles={['restaurateur']}>
              <ManageDishes />
            </RoleProtectedRoute>
          }
        />
        <Route
  path="restaurateur/stocks"
  element={
    <RoleProtectedRoute allowedRoles={['restaurateur']}>
      <ManageStocks />
    </RoleProtectedRoute>
  }
/>
<Route
  path="restaurateur/horaires"
  element={
    <RoleProtectedRoute allowedRoles={['restaurateur']}>
      <ManageHours />
    </RoleProtectedRoute>
  }
/>
        <Route
          path="restaurateur/commandes"
          element={
            <RoleProtectedRoute allowedRoles={['restaurateur']}>
              <ManageOrders />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="restaurateur/reservations"
          element={
            <RoleProtectedRoute allowedRoles={['restaurateur']}>
              <ManageReservations />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="restaurateur/statistiques"
          element={
            <RoleProtectedRoute allowedRoles={['restaurateur']}>
              <Statistics />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="livreur"
          element={
            <RoleProtectedRoute allowedRoles={['livreur']}>
              <DeliveryDashboard />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="livreur/disponibles"
          element={
            <RoleProtectedRoute allowedRoles={['livreur']}>
              <AvailableOrders />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="livreur/mes-livraisons"
          element={
            <RoleProtectedRoute allowedRoles={['livreur']}>
              <MyDeliveries />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="livreur/historique"
          element={
            <RoleProtectedRoute allowedRoles={['livreur']}>
              <DeliveryHistory />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="admin"
          element={
            <RoleProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="admin/utilisateurs"
          element={
            <RoleProtectedRoute allowedRoles={['admin']}>
              <ManageUsers />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="admin/restaurants"
          element={
            <RoleProtectedRoute allowedRoles={['admin']}>
              <ManageRestaurants />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="admin/commandes"
          element={
            <RoleProtectedRoute allowedRoles={['admin']}>
              <AdminOrders />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="admin/paiements"
          element={
            <RoleProtectedRoute allowedRoles={['admin']}>
              <Payments />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="admin/statistiques"
          element={
            <RoleProtectedRoute allowedRoles={['admin']}>
              <AdminStatistics />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="admin/parametres"
          element={
            <RoleProtectedRoute allowedRoles={['admin']}>
              <Settings />
            </RoleProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;