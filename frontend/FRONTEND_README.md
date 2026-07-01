# ProStore Frontend - MERN Stack

A complete React frontend for an e-commerce product management system using Zustand for state management and Tailwind CSS for styling.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation bar with responsive menu
│   │   ├── ProductCard.jsx      # Individual product card component
│   │   ├── ProductForm.jsx      # Modal form for create/edit products
│   │   ├── About.jsx            # About page content
│   │   └── Footer.jsx           # Footer component
│   ├── pages/
│   │   ├── HomePage.jsx         # Display all products
│   │   ├── DetailPage.jsx       # Individual product details
│   │   └── AdminPage.jsx        # Product management interface
│   ├── Store/
│   │   └── ProductStore.js      # Zustand store for product management
│   ├── App.jsx                  # Main app component with routes
│   ├── main.jsx                 # Entry point
│   ├── App.css                  # Global styles
│   ├── index.css                # Base styles
│   └── assets/                  # Static assets
├── package.json
├── vite.config.js
├── eslint.config.js
└── index.html
```

## Features

### ✅ Implemented Features

1. **Product Display**
   - Grid layout showing all products
   - Dynamic product cards with images, name, description, and price
   - Responsive design (mobile, tablet, desktop)

2. **Product Management (Admin Panel)**
   - View all products in table format
   - Create new products
   - Edit existing products
   - Delete products with confirmation
   - Form validation

3. **Product Details**
   - Detailed product view with full information
   - Product image display
   - Price and description
   - Metadata (Product ID, Creation date)
   - Add to cart button

4. **Navigation**
   - Sticky navigation bar
   - Responsive mobile menu
   - Links to Home, About, and Admin pages
   - Dark theme design

5. **State Management**
   - Zustand store with full CRUD operations
   - Error handling and loading states
   - Product filtering and sorting

## Installation

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Ensure backend is running:**
   The frontend expects the backend API at `http://localhost:5000/api`

3. **Start development server:**
   ```bash
   npm run dev
   ```
   The app will run at `http://localhost:5173` (or next available port)

## API Integration

The frontend connects to the following backend endpoints:

| Method | Endpoint | Action |
|--------|----------|--------|
| GET | `/api/products` | Fetch all products |
| GET | `/api/products/:id` | Fetch product by ID |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

### Product Data Structure
```javascript
{
  _id: String,           // MongoDB ID
  name: String,          // Product name
  discription: String,   // Product description (note: typo in backend)
  price: Number,         // Product price
  imageURL: String,      // Product image URL
  createdAt: Date,       // Creation timestamp
  updatedAt: Date        // Last update timestamp
}
```

## Components

### ProductCard.jsx
Displays individual product with:
- Product image
- Name and description
- Price
- View Details button
- Delete button with confirmation

### ProductForm.jsx
Modal form for creating/editing products:
- Product name input
- Description textarea
- Price input (validated as positive number)
- Image URL input
- Form validation
- Error messages

### HomePage.jsx
Main landing page featuring:
- Welcome message
- Grid of all products
- Loading and error states
- Automatic product fetching on mount

### DetailPage.jsx
Product detail view showing:
- Full product information
- Larger product image
- Complete description
- Price display
- Product metadata
- Back to products link
- Add to cart button

### AdminPage.jsx
Product management interface with:
- Table view of all products
- Add Product button
- Edit product functionality
- Delete with confirmation
- Product thumbnails
- Loading and error handling

### Navbar.jsx
Navigation component featuring:
- ProStore branding
- Desktop menu with Home, About, Admin links
- Responsive mobile hamburger menu
- Dark theme with hover effects
- Sticky positioning

## Store (ProductStore.js)

Zustand store with the following methods:

```javascript
// Fetch all products
fetchProducts()

// Create new product
createProduct(productData)

// Get product by ID
getProductById(id)

// Update product
updateProduct(id, productData)

// Delete product
deleteProduct(id)
```

### Store State
```javascript
{
  products: [],           // Array of all products
  selectedProduct: null,  // Currently selected product
  loading: false,         // Loading state
  error: null            // Error message
}
```

## Available Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | HomePage | Display all products |
| `/about` | About | About page |
| `/detail/:id` | DetailPage | Product details |
| `/admin` | AdminPage | Product management |

## Styling

The project uses:
- **Tailwind CSS** for utility-first styling
- **Responsive design** with mobile-first approach
- **Dark theme** in navigation and footer
- **Custom shadows and transitions** for better UX

### Color Scheme
- Primary: Blue (`bg-blue-500`, `hover:bg-blue-600`)
- Danger: Red (`bg-red-500`, `hover:bg-red-600`)
- Background: Gray (`bg-gray-100`)
- Text: Gray (`text-gray-600`, `text-gray-300`)

## Icons

Uses [lucide-react](https://lucide.dev/) for icons:
- `Menu`, `X` - Mobile menu
- `Trash2` - Delete action
- `ArrowLeft` - Back navigation
- `Edit2` - Edit action
- `Plus` - Add action

## Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm lint
```

## Dependencies

- **react** - UI library
- **react-dom** - DOM rendering
- **react-router-dom** - Client-side routing
- **zustand** - State management
- **tailwindcss** - CSS framework
- **lucide-react** - Icon library
- **vite** - Build tool

## Error Handling

The application handles various error scenarios:
- Network errors when fetching products
- Validation errors in forms
- API errors with user-friendly messages
- Product not found errors
- Failed CRUD operations

## Future Enhancements

- [ ] Shopping cart functionality
- [ ] User authentication and authorization
- [ ] Product search and filtering
- [ ] Product categories
- [ ] Wishlist feature
- [ ] Payment integration
- [ ] Order management
- [ ] User reviews and ratings
- [ ] Stock management
- [ ] Image upload functionality

## Troubleshooting

### Backend not connecting
- Ensure backend is running on `http://localhost:5000`
- Check CORS configuration in backend
- Verify API endpoints are correct

### Products not displaying
- Check browser console for API errors
- Verify backend has product data
- Check network tab in DevTools

### Form validation issues
- Ensure all required fields are filled
- Price must be a positive number
- Image URL must be a valid URL

## License

This project is part of the MERN Stack E-commerce application.
