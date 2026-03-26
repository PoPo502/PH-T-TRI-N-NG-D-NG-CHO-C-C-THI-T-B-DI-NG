import { createBrowserRouter } from "react-router";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import CookingModePage from "./pages/CookingModePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SettingsPage from "./pages/SettingsPage";
import FavoritesPage from "./pages/FavoritesPage";
import ShoppingPage from "./pages/ShoppingPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import CommunityPage from "./pages/CommunityPage";
import PostDetailPage from "./pages/PostDetailPage";
import ReviewPage from "./pages/ReviewPage";
import NewPostPage from "./pages/NewPostPage";
import ProfilePage from "./pages/ProfilePage";
import MyPostsPage from "./pages/MyPostsPage";
import NearbyStoresPage from "./pages/NearbyStoresPage";
import NotificationPage from "./pages/NotificationPage";

export const router = createBrowserRouter([
  // Main tabs
  { path: "/", Component: HomePage },
  { path: "/search", Component: SearchPage },
  { path: "/favorites", Component: FavoritesPage },
  { path: "/shopping", Component: ShoppingPage },
  { path: "/settings", Component: SettingsPage },

  // Profile
  { path: "/profile", Component: ProfilePage },
  { path: "/my-posts", Component: MyPostsPage },

  // Recipe flow
  { path: "/recipe/:id", Component: RecipeDetailPage },
  { path: "/cook/:id/step/:step", Component: CookingModePage },
  { path: "/recipe/:id/reviews", Component: ReviewPage },

  // Shopping flow
  { path: "/cart", Component: CartPage },
  { path: "/checkout", Component: CheckoutPage },
  { path: "/order-success", Component: OrderSuccessPage },
  { path: "/nearby-stores", Component: NearbyStoresPage },

  // Community flow
  { path: "/community", Component: CommunityPage },
  { path: "/community/post/:id", Component: PostDetailPage },
  { path: "/community/new-post", Component: NewPostPage },

  // Auth
  { path: "/login", Component: LoginPage },
  { path: "/register", Component: RegisterPage },

  // Notification
  { path: "/notifications", Component: NotificationPage },
]);