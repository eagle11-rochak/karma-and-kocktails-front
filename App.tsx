import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, User, LogOut, Settings, Package, MessageCircle } from 'lucide-react';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { AuthProvider, useAuth } from './components/AuthProvider';
import { AuthModal } from './components/AuthModal';
import { Chatbot } from './components/Chatbot';
import { CartContext } from './contexts/CartContext';
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { MenuPage } from './components/pages/MenuPage';
import './index.css';

// Import Supabase info with fallback handling
import { projectId, publicAnonKey } from './utils/supabase/info';
import type { MenuItem, CartItem, Order, Branch } from './types';

// Default constants to ensure app always works
const defaultMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, tomatoes, basil, and olive oil on our homemade crust',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1681567604770-0dc826c870ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGRlbGljaW91cyUyMGZvb2R8ZW58MXx8fHwxNzU1NzkyODg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Pizza',
    rating: 4.8,
    isVegetarian: true,
    preparationTime: 15,
  },
  {
    id: '2',
    name: 'Classic Burger',
    description: 'Juicy beef patty with lettuce, tomato, onion, pickles, and our special sauce',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1586540480250-e3a0717298b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmcmllcyUyMGFtZXJpY2FuJTIwZm9vZHxlbnwxfHx8fDE3NTU3OTI4ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Burgers',
    rating: 4.6,
    preparationTime: 12,
  },
  {
    id: '3',
    name: 'Karma Mojito',
    description: 'Fresh mint, lime, sugar, and premium white rum served over ice',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1724155331840-263a0454d8bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2ppdG8lMjBjb2NrdGFpbCUyMGRyaW5rfGVufDF8fHx8MTc1NTc5MzEzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Cocktails',
    rating: 4.9,
    isVegetarian: true,
    preparationTime: 5,
  },
  {
    id: '4',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center, served with vanilla ice cream',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBsYXZhJTIwY2FrZSUyMGRlc3NlcnR8ZW58MXx8fHwxNzU1NzkzMTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Desserts',
    rating: 4.9,
    isVegetarian: true,
    preparationTime: 10,
  },
];

const defaultBranches: Branch[] = [
  {
    id: '1',
    name: 'Downtown Branch',
    address: '123 Main Street, Downtown',
    phone: '+1 (555) 123-4567',
    hours: '11:00 AM - 11:00 PM',
    coordinates: { lat: 40.7128, lng: -74.0060 },
  },
  {
    id: '2',
    name: 'Uptown Branch',
    address: '456 Oak Avenue, Uptown',
    phone: '+1 (555) 987-6543',
    hours: '10:00 AM - 12:00 AM',
    coordinates: { lat: 40.7589, lng: -73.9851 },
  },
];

const navigation = [
  { name: 'Home', page: 'home' },
  { name: 'About', page: 'about' },
  { name: 'Menu', page: 'menu' },
  { name: 'Branches', page: 'branches' },
  { name: 'Orders', page: 'orders' },
  { name: 'Contact', page: 'contact' },
];

// Temporary placeholder components - these will be replaced with full implementations
function BranchesPage({ selectedBranch, setSelectedBranch, branches }: { 
  selectedBranch: Branch | null; 
  setSelectedBranch: (branch: Branch) => void;
  branches: Branch[];
}) {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-emerald-50 to-teal-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 gradient-text">
          Our Locations
        </h1>
        <p className="text-center text-muted-foreground mb-8">
          Visit us at any of our convenient locations
        </p>
        <div className="text-center">
          <p className="text-lg">Branches page will be implemented soon!</p>
          {selectedBranch && (
            <p className="text-sm text-muted-foreground mt-2">
              Currently selected: {selectedBranch.name}
            </p>
          )}
          {branches.length > 0 && (
            <div className="mt-4 space-y-2">
              {branches.map((branch) => (
                <Button
                  key={branch.id}
                  variant={selectedBranch?.id === branch.id ? "default" : "outline"}
                  onClick={() => setSelectedBranch(branch)}
                  className="block mx-auto"
                >
                  {branch.name}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CartPage({ 
  createOrder, 
  setCurrentPage, 
  selectedBranch,
  onAuthRequired 
}: { 
  createOrder: (items: CartItem[], paymentMethod: string) => Promise<string>; 
  setCurrentPage: (page: string) => void;
  selectedBranch: Branch | null;
  onAuthRequired: () => void;
}) {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-purple-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 gradient-text">
          Your Cart
        </h1>
        <div className="text-center">
          <p className="text-lg">Cart functionality will be implemented soon!</p>
          {selectedBranch && (
            <p className="text-sm text-muted-foreground mt-2">
              Delivery to: {selectedBranch.name}
            </p>
          )}
          <Button onClick={() => setCurrentPage('menu')} className="mt-4">
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}

function OrdersPage({ 
  orders, 
  setCurrentPage,
  onAuthRequired 
}: { 
  orders: Order[]; 
  setCurrentPage: (page: string) => void;
  onAuthRequired: () => void;
}) {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 gradient-text">
          Your Orders
        </h1>
        <div className="text-center">
          <p className="text-lg">Order tracking will be implemented soon!</p>
          <p className="text-sm text-muted-foreground mt-2">
            {orders.length} orders found
          </p>
          <Button onClick={() => setCurrentPage('menu')} className="mt-4">
            Place New Order
          </Button>
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-rose-50 to-orange-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 gradient-text">
          Contact Us
        </h1>
        <div className="text-center">
          <p className="text-lg">Contact form will be implemented soon!</p>
          <p className="text-sm text-muted-foreground mt-2">
            For now, you can reach us via WhatsApp or our AI chatbot for instant assistance!
          </p>
        </div>
      </div>
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-purple-50 to-pink-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Your Profile
        </h1>
        <div className="text-center">
          <p className="text-lg">Profile management will be implemented soon!</p>
        </div>
      </div>
    </div>
  );
}

// Error boundary component
function ErrorBoundary({ children }: { children: React.ReactNode }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      console.error('Application error:', event.error);
      setHasError(true);
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive mb-4">Something went wrong</h1>
          <p className="text-muted-foreground mb-4">
            We're experiencing some technical difficulties. Please refresh the page.
          </p>
          <Button onClick={() => window.location.reload()}>
            Refresh Page
          </Button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

function AppContent() {
  const { user, signOut, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [branches, setBranches] = useState<Branch[]>(defaultBranches);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(defaultMenuItems);

  // Initialize selected branch safely
  useEffect(() => {
    if (branches.length > 0 && !selectedBranch) {
      setSelectedBranch(branches[0]);
    }
  }, [branches, selectedBranch]);

  // Fetch menu items from backend
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        // Only try to fetch if we have valid project info
        if (!projectId || !publicAnonKey) {
          console.log('Supabase not configured, using default menu');
          return;
        }

        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-807de55a/menu`, {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.menu && data.menu.length > 0) {
            const transformedMenu = data.menu.map((item: any) => ({
              id: item.id,
              name: item.name,
              description: item.description,
              price: item.price,
              image: defaultMenuItems.find(defaultItem => 
                defaultItem.name.toLowerCase().includes(item.name.toLowerCase().split(' ')[0])
              )?.image || defaultMenuItems[0].image,
              category: item.category,
              rating: 4.5 + Math.random() * 0.5,
              isVegetarian: item.is_vegetarian,
              isSpicy: item.name.toLowerCase().includes('spicy'),
              preparationTime: item.preparation_time || 15,
            }));
            setMenuItems(transformedMenu);
          }
        } else {
          console.log('Backend menu not available, using defaults');
        }
      } catch (error) {
        console.error('Failed to fetch menu, using defaults:', error);
      }
    };

    // Only fetch menu after initial auth load is complete
    if (!loading) {
      fetchMenu();
    }
  }, [loading]);

  // Fetch user orders
  useEffect(() => {
    const fetchOrders = async () => {
      if (!user || !projectId || !publicAnonKey) return;
      
      try {
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-807de55a/orders/user`, {
          headers: {
            'Authorization': `Bearer ${user.session?.access_token || publicAnonKey}`,
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          setOrders(data.orders || []);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      }
    };

    fetchOrders();
  }, [user]);

  // Cart functions
  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCartItems([]);

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const cartValue = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
  };

  // Create a new order
  const createOrder = async (items: CartItem[], paymentMethod: string) => {
    const subtotal = getCartTotal();
    const deliveryFee = 3.99;
    const tax = subtotal * 0.1;
    const total = subtotal + deliveryFee + tax;

    const orderData = {
      items,
      total,
      branch: selectedBranch?.name || 'Downtown Branch',
      payment_method: paymentMethod,
      estimatedTime: Math.max(...items.map(item => item.preparationTime || 15)) + 10,
    };

    if (user && projectId && publicAnonKey) {
      try {
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-807de55a/orders`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.session?.access_token || publicAnonKey}`,
          },
          body: JSON.stringify(orderData),
        });

        if (response.ok) {
          const data = await response.json();
          clearCart();
          
          const ordersResponse = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-807de55a/orders/user`, {
            headers: {
              'Authorization': `Bearer ${(user as any)?.session?.access_token || publicAnonKey}`,
            },
          });
          
          if (ordersResponse.ok) {
            const ordersData = await ordersResponse.json();
            setOrders(ordersData.orders || []);
          }
          
          return data.order.id;
        }
      } catch (error) {
        console.error('Failed to create order:', error);
      }
    }

    // Fallback for offline mode
    const orderId = `ORD-${Date.now()}`;
    const newOrder: Order = {
      id: orderId,
      items,
      total,
      status: 'confirmed',
      date: new Date().toISOString().split('T')[0],
      branch: selectedBranch?.name || 'Downtown Branch',
      estimatedTime: orderData.estimatedTime,
      trackingSteps: [
        { label: 'Order Confirmed', completed: true, time: new Date().toLocaleTimeString() },
        { label: 'Preparing', completed: false },
        { label: 'Ready for Pickup/Delivery', completed: false },
        { label: 'Out for Delivery', completed: false },
        { label: 'Delivered', completed: false },
      ],
    };
    
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return orderId;
  };

  // Show loading screen while authentication is initializing
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading Karma & Kocktails...</p>
        </div>
      </div>
    );
  }

  return (
    <CartContext.Provider value={cartValue}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <motion.header 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="bg-white/95 backdrop-blur-lg shadow-lg sticky top-0 z-50 border-b border-border/50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 cursor-pointer" 
                onClick={() => setCurrentPage('home')}
              >
                <h1 className="text-2xl font-bold text-purple-700">
                  Karma & Kocktails
                </h1>
              </motion.div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-2">
                {navigation.map((item, index) => (
                  <motion.button
                    key={item.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage(item.page)}
                    className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                      currentPage === item.page
                        ? 'text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg'
                        : 'text-muted-foreground hover:text-primary hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50'
                    }`}
                  >
                    {item.name}
                  </motion.button>
                ))}
              </nav>

              {/* User Menu and Cart */}
              <div className="flex items-center space-x-4">
                {/* User Menu */}
                {user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button variant="ghost" className="flex items-center gap-2 hover:bg-purple-50">
                          <User className="h-4 w-4" />
                          {user.name || user.email}
                        </Button>
                      </motion.div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => setCurrentPage('profile')}>
                        <Settings className="h-4 w-4 mr-2" />
                        Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setCurrentPage('orders')}>
                        <Package className="h-4 w-4 mr-2" />
                        My Orders
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={signOut}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      onClick={() => setShowAuthModal(true)}
                      className="border-purple-200 hover:border-purple-300"
                    >
                      <User className="h-4 w-4 mr-2" />
                      Sign In
                    </Button>
                  </motion.div>
                )}

                {/* Cart Button */}
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage('cart')}
                    className="relative hover:shadow-lg transition-all duration-300 border-purple-200 hover:border-purple-300"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <AnimatePresence>
                      {cartItems.length > 0 && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="absolute -top-2 -right-2"
                        >
                          <Badge className="h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-gradient-to-r from-purple-600 to-blue-600">
                            {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                          </Badge>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Button>
                </motion.div>

                {/* Mobile menu button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden p-2 rounded-full hover:bg-purple-50 transition-colors"
                >
                  <motion.div
                    animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                  </motion.div>
                </motion.button>
              </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="md:hidden pb-4 overflow-hidden"
                >
                  <nav className="flex flex-col space-y-2">
                    {navigation.map((item, index) => (
                      <motion.button
                        key={item.name}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 4 }}
                        onClick={() => {
                          setCurrentPage(item.page);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`px-4 py-3 rounded-lg text-left transition-all duration-300 font-medium ${
                          currentPage === item.page
                            ? 'text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg'
                            : 'text-muted-foreground hover:text-primary hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50'
                        }`}
                      >
                        {item.name}
                      </motion.button>
                    ))}
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="relative">
          <AnimatePresence mode="wait">
            {currentPage === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <HomePage setCurrentPage={setCurrentPage} menuItems={menuItems} />
              </motion.div>
            )}
            {currentPage === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <AboutPage />
              </motion.div>
            )}
            {currentPage === 'menu' && (
              <motion.div
                key="menu"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <MenuPage menuItems={menuItems} />
              </motion.div>
            )}
            {currentPage === 'branches' && (
              <motion.div
                key="branches"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <BranchesPage 
                  selectedBranch={selectedBranch} 
                  setSelectedBranch={setSelectedBranch} 
                  branches={branches}
                />
              </motion.div>
            )}
            {currentPage === 'cart' && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <CartPage 
                  createOrder={createOrder} 
                  setCurrentPage={setCurrentPage} 
                  selectedBranch={selectedBranch}
                  onAuthRequired={() => setShowAuthModal(true)}
                />
              </motion.div>
            )}
            {currentPage === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <OrdersPage 
                  orders={orders} 
                  setCurrentPage={setCurrentPage}
                  onAuthRequired={() => setShowAuthModal(true)}
                />
              </motion.div>
            )}
            {currentPage === 'contact' && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <ContactPage />
              </motion.div>
            )}
            {currentPage === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <ProfilePage />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Floating Action Buttons - Right Bottom Corner */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
          {/* AI Chatbot */}
          <Chatbot menuItems={menuItems} branches={branches} />
          
          {/* WhatsApp Chat Button */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2, duration: 0.5, type: "spring" }}
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Button
                size="lg"
                className="rounded-full h-14 w-14 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-xl border-0 relative overflow-hidden group"
                onClick={() => window.open('https://wa.me/1234567890', '_blank')}
              >
                <motion.div
                  whileHover={{ rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MessageCircle className="h-6 w-6 text-white" />
                </motion.div>
                
                {/* Pulse effect */}
                <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20" />
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Auth Modal */}
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      </div>
    </CartContext.Provider>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
}