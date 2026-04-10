# DCPE ERP Solutions - Frontend

A modern, responsive HTML/CSS/JavaScript frontend for the DCPE ERP (Enterprise Resource Planning) system. This frontend provides a complete user interface for managing all aspects of business operations.

## Features

### 📊 Dashboard
- **Overview Statistics**: Real-time display of key metrics (inventory, sales, purchases, accounts)
- **Charts & Graphs**: Visual representations of sales trends and inventory status
- **Recent Transactions**: Quick view of recent business activities
- **Quick Actions**: One-click access to common tasks

### 📦 Inventory Management
- Product catalog with categories
- Stock level monitoring
- Low stock alerts
- Product search and filtering
- Add/Edit/Delete products

### 💰 Sales Management
- Invoice generation and tracking
- Sales history
- Customer information
- Payment status tracking
- Revenue analytics

### 🛒 Purchase Management
- Purchase order creation
- Vendor management
- Delivery tracking
- Purchase history
- Cost analysis

### 📈 Accounts & Finance
- Financial summaries
- Transaction logging
- Account management
- Debit/Credit tracking
- Balance sheet overview

### 👥 Employee Management
- Employee directory
- Department organization
- Employee records
- Contact information
- Status tracking

### 📋 Reports
- Sales reports
- Inventory reports
- Financial statements
- Purchase analysis
- Custom report generation

## Project Structure

```
frontend/
├── index.html              # Main HTML file with all pages
├── assets/
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   ├── js/
│   │   └── app.js         # Main JavaScript file
│   └── img/
│       └── avatar.png     # User avatar placeholder
└── README.md              # This file
```

## Getting Started

### Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No dependencies or build tools required
- Works offline

### Installation

1. **Clone or Download** the frontend folder:
```bash
cd /path/to/dcpe_erp_solutions/frontend
```

2. **Open in Browser**:
   - Double-click `index.html` to open in default browser
   - Or run a local server:
   ```bash
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

3. **Start Using**:
   - Navigate between modules using the sidebar menu
   - Use search functionality to find items
   - Try the Add Product button to test the modal

## Key Sections

### Navigation
- **Sidebar**: Main navigation menu with all modules
- **Top Header**: Search, user profile, and page title
- **Mobile Menu**: Hamburger menu for responsive design

### Styling
- Modern gradient colors with purple/blue theme
- Responsive design for desktop, tablet, and mobile
- Smooth animations and transitions
- Professional card-based layout

### JavaScript Features
- Page routing and navigation
- Modal dialogs for forms
- Data management system (ERPDataManager class)
- Search and filter functionality
- Keyboard shortcuts (Ctrl+K for search, Esc to close modal)
- Notification system for user feedback
- Canvas-based charts

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` / `Cmd+K` | Focus search bar |
| `Esc` | Close modal dialogs |

## Customization

### Colors
Edit the CSS custom properties in `assets/css/style.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    --success-color: #10b981;
    --warning-color: #f59e0b;
    --danger-color: #ef4444;
    /* ... more colors ... */
}
```

### Logo & Company Name
In `index.html`, update:
```html
<div class="logo">
    <h1>DCPE ERP</h1>
    <p>Solutions</p>
</div>
```

### User Profile
Update user information in the header:
```html
<div class="user-info">
    <p class="user-name">John Doe</p>
    <p class="user-role">Administrator</p>
</div>
```

## Integration with Backend

To connect with your backend API:

1. **Update API Endpoints** in `app.js`:
   - Modify the `ERPDataManager` class to call your API
   - Replace mock data with real API calls

2. **Example API Integration**:
```javascript
async addProduct(product) {
    const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
    });
    return await response.json();
}
```

3. **Authentication**:
   - Add login page
   - Implement JWT token handling
   - Secure API calls with authentication headers

## Responsive Design

The frontend is fully responsive and works on:
- **Desktop**: Full sidebar navigation and multi-column layouts
- **Tablet**: Optimized spacing and touch-friendly buttons
- **Mobile**: Hamburger menu, single-column layouts, optimized for smaller screens

## Features Ready for Development

- [ ] Backend API integration
- [ ] User authentication & login
- [ ] Database persistence
- [ ] Real chart library (Chart.js, Apex Charts)
- [ ] Export to PDF/Excel reports
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Advanced filtering and search
- [ ] Role-based access control (RBAC)
- [ ] Audit logs
- [ ] Backup and restore functionality

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ⚠️ Internet Explorer (limited support)

## Performance

- Fast loading time (no external dependencies)
- Optimized CSS with minimal overhead
- Efficient JavaScript with event delegation
- Responsive images and assets

## Troubleshooting

### Charts not displaying
- Ensure browser supports HTML5 Canvas
- Check browser console for errors
- Verify JavaScript is enabled

### Mobile menu not working
- Check if viewport meta tag is present
- Verify CSS media queries are loaded
- Test on different mobile browsers

### Modals not opening
- Ensure JavaScript is enabled
- Check for console errors
- Verify modal ID matches in HTML and JS

## Future Enhancements

1. **Advanced Analytics**: Implement real charting library (Chart.js)
2. **Offline Mode**: PWA functionality for offline access
3. **Mobile App**: React Native or Flutter version
4. **Integrations**: Connect with popular services (Stripe, PayPal, etc.)
5. **Automation**: Workflow automation and task scheduling
6. **AI Features**: Inventory prediction, sales forecasting

## Support & Documentation

For issues or questions:
1. Check existing documentation in comments
2. Review JavaScript console for error messages
3. Test with sample data first
4. Verify all files are in correct directory structure

## License

This ERP frontend is part of DCPE ERP Solutions.
Unauthorized copying and distribution of this project is prohibited.

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-04-11 | Initial release with 7 main modules |

---

**Built with ❤️ for efficient business management**
