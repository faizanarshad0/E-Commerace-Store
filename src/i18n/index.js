import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation
      'nav.products': 'Products',
      'nav.cart': 'Cart',
      'nav.search': 'Search products...',
      'nav.categories': 'All Categories',
      
      // Product
      'product.addToCart': 'Add to Cart',
      'product.price': 'Price',
      'product.rating': 'Rating',
      'product.reviews': 'Reviews',
      'product.description': 'Description',
      'product.features': 'Key Features',
      
      // Cart
      'cart.title': 'Shopping Cart',
      'cart.empty': 'Your cart is empty',
      'cart.emptySubtext': 'Add some products to get started!',
      'cart.total': 'Total',
      'cart.checkout': 'Proceed to Checkout',
      'cart.clear': 'Clear Cart',
      'cart.quantity': 'Qty',
      'cart.remove': 'Remove',
      
      // Checkout
      'checkout.title': 'Checkout',
      'checkout.shipping': 'Shipping Information',
      'checkout.payment': 'Payment Method',
      'checkout.placeOrder': 'Place Order',
      'checkout.processing': 'Processing...',
      
      // Notifications
      'notification.addedToCart': 'added to cart!',
      'notification.removedFromCart': 'removed from cart',
      'notification.cartCleared': 'Cart cleared',
      'notification.orderPlaced': 'Order placed successfully!',
      
      // Filters
      'filter.sortBy': 'Sort By',
      'filter.priceRange': 'Price Range',
      'filter.clearFilters': 'Clear Filters',
      'filter.results': 'products found',
      
      // Categories
      'category.electronics': 'Electronics',
      'category.clothing': 'Clothing',
      'category.jewelery': 'Jewelry',
      'category.mensClothing': "Men's Clothing",
      'category.womensClothing': "Women's Clothing",
      
      // Common
      'common.loading': 'Loading...',
      'common.error': 'Error',
      'common.retry': 'Retry',
      'common.close': 'Close',
      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.submit': 'Submit',
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.sort': 'Sort',
      'common.view': 'View',
      'common.edit': 'Edit',
      'common.delete': 'Delete',
      
      // Loyalty
      'loyalty.points': 'Loyalty Points',
      'loyalty.tier': 'Tier',
      'loyalty.rewards': 'Rewards',
      'loyalty.referrals': 'Referrals',
      'loyalty.redeem': 'Redeem',
      
      // Currency
      'currency.usd': 'USD ($)',
      'currency.eur': 'EUR (€)',
      'currency.gbp': 'GBP (£)',
      'currency.jpy': 'JPY (¥)',
    }
  },
  es: {
    translation: {
      // Navigation
      'nav.products': 'Productos',
      'nav.cart': 'Carrito',
      'nav.search': 'Buscar productos...',
      'nav.categories': 'Todas las Categorías',
      
      // Product
      'product.addToCart': 'Añadir al Carrito',
      'product.price': 'Precio',
      'product.rating': 'Calificación',
      'product.reviews': 'Reseñas',
      'product.description': 'Descripción',
      'product.features': 'Características Principales',
      
      // Cart
      'cart.title': 'Carrito de Compras',
      'cart.empty': 'Tu carrito está vacío',
      'cart.emptySubtext': '¡Añade algunos productos para comenzar!',
      'cart.total': 'Total',
      'cart.checkout': 'Proceder al Pago',
      'cart.clear': 'Vaciar Carrito',
      'cart.quantity': 'Cant.',
      'cart.remove': 'Eliminar',
      
      // Checkout
      'checkout.title': 'Pagar',
      'checkout.shipping': 'Información de Envío',
      'checkout.payment': 'Método de Pago',
      'checkout.placeOrder': 'Realizar Pedido',
      'checkout.processing': 'Procesando...',
      
      // Notifications
      'notification.addedToCart': 'añadido al carrito!',
      'notification.removedFromCart': 'eliminado del carrito',
      'notification.cartCleared': 'Carrito vaciado',
      'notification.orderPlaced': '¡Pedido realizado con éxito!',
      
      // Filters
      'filter.sortBy': 'Ordenar Por',
      'filter.priceRange': 'Rango de Precio',
      'filter.clearFilters': 'Limpiar Filtros',
      'filter.results': 'productos encontrados',
      
      // Categories
      'category.electronics': 'Electrónicos',
      'category.clothing': 'Ropa',
      'category.jewelery': 'Joyería',
      'category.mensClothing': 'Ropa de Hombre',
      'category.womensClothing': 'Ropa de Mujer',
      
      // Common
      'common.loading': 'Cargando...',
      'common.error': 'Error',
      'common.retry': 'Reintentar',
      'common.close': 'Cerrar',
      'common.save': 'Guardar',
      'common.cancel': 'Cancelar',
      'common.submit': 'Enviar',
      'common.search': 'Buscar',
      'common.filter': 'Filtrar',
      'common.sort': 'Ordenar',
      'common.view': 'Ver',
      'common.edit': 'Editar',
      'common.delete': 'Eliminar',
      
      // Loyalty
      'loyalty.points': 'Puntos de Lealtad',
      'loyalty.tier': 'Nivel',
      'loyalty.rewards': 'Recompensas',
      'loyalty.referrals': 'Referencias',
      'loyalty.redeem': 'Canjear',
      
      // Currency
      'currency.usd': 'USD ($)',
      'currency.eur': 'EUR (€)',
      'currency.gbp': 'GBP (£)',
      'currency.jpy': 'JPY (¥)',
    }
  },
  fr: {
    translation: {
      // Navigation
      'nav.products': 'Produits',
      'nav.cart': 'Panier',
      'nav.search': 'Rechercher des produits...',
      'nav.categories': 'Toutes les Catégories',
      
      // Product
      'product.addToCart': 'Ajouter au Panier',
      'product.price': 'Prix',
      'product.rating': 'Note',
      'product.reviews': 'Avis',
      'product.description': 'Description',
      'product.features': 'Caractéristiques Principales',
      
      // Cart
      'cart.title': 'Panier d\'Achat',
      'cart.empty': 'Votre panier est vide',
      'cart.emptySubtext': 'Ajoutez des produits pour commencer!',
      'cart.total': 'Total',
      'cart.checkout': 'Procéder au Paiement',
      'cart.clear': 'Vider le Panier',
      'cart.quantity': 'Qté',
      'cart.remove': 'Supprimer',
      
      // Checkout
      'checkout.title': 'Paiement',
      'checkout.shipping': 'Informations de Livraison',
      'checkout.payment': 'Méthode de Paiement',
      'checkout.placeOrder': 'Passer Commande',
      'checkout.processing': 'Traitement...',
      
      // Notifications
      'notification.addedToCart': 'ajouté au panier!',
      'notification.removedFromCart': 'retiré du panier',
      'notification.cartCleared': 'Panier vidé',
      'notification.orderPlaced': 'Commande passée avec succès!',
      
      // Filters
      'filter.sortBy': 'Trier Par',
      'filter.priceRange': 'Gamme de Prix',
      'filter.clearFilters': 'Effacer les Filtres',
      'filter.results': 'produits trouvés',
      
      // Categories
      'category.electronics': 'Électronique',
      'category.clothing': 'Vêtements',
      'category.jewelery': 'Bijoux',
      'category.mensClothing': 'Vêtements Homme',
      'category.womensClothing': 'Vêtements Femme',
      
      // Common
      'common.loading': 'Chargement...',
      'common.error': 'Erreur',
      'common.retry': 'Réessayer',
      'common.close': 'Fermer',
      'common.save': 'Sauvegarder',
      'common.cancel': 'Annuler',
      'common.submit': 'Soumettre',
      'common.search': 'Rechercher',
      'common.filter': 'Filtrer',
      'common.sort': 'Trier',
      'common.view': 'Voir',
      'common.edit': 'Modifier',
      'common.delete': 'Supprimer',
      
      // Loyalty
      'loyalty.points': 'Points de Fidélité',
      'loyalty.tier': 'Niveau',
      'loyalty.rewards': 'Récompenses',
      'loyalty.referrals': 'Parrainages',
      'loyalty.redeem': 'Échanger',
      
      // Currency
      'currency.usd': 'USD ($)',
      'currency.eur': 'EUR (€)',
      'currency.gbp': 'GBP (£)',
      'currency.jpy': 'JPY (¥)',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;