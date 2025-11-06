# Selectum UI Redesign - Installation Guide

This package contains the complete UI redesign for Selectum with a beautiful tile-based home page and new features.

## 🎨 What's New

### Visual Redesign
- ✅ **Dark navy blue background** (#0a1628)
- ✅ **Tile-based home page** with smooth hover effects
- ✅ **Modern card-based layouts** throughout
- ✅ **Blue accent colors** (#5B9BD5)
- ✅ **Professional icons** using Lucide React
- ✅ **Smooth animations** and transitions
- ✅ **Fully responsive** design

### New Pages
- ✅ **HomePage** - Beautiful tile navigation
- ✅ **CV Analysis** - Placeholder for AI-powered CV parsing
- ✅ **Candidate Shortlists** - Manage candidate pools
- ✅ **Settings** - Application configuration

### Updated Features
- ✅ **Search bar** - Contextual search (ready for implementation)
- ✅ **Back to Home** buttons on all pages
- ✅ **Consistent navigation** structure
- ✅ **Better spacing** and typography

## 📦 Installation

### Step 1: Install New Dependencies

```powershell
cd frontend
npm install lucide-react
```

`lucide-react` is a beautiful icon library we're using for all the icons.

### Step 2: Backup Your Current Files

```powershell
# From frontend/src directory
Copy-Item App.js App.js.backup
Copy-Item App.css App.css.backup
```

### Step 3: Copy New Files

Extract the ui-redesign archive and copy files:

```powershell
# Copy main files
Copy-Item -Path "path\to\extracted\frontend\src\App.js" -Destination "frontend\src\" -Force
Copy-Item -Path "path\to\extracted\frontend\src\App.css" -Destination "frontend\src\" -Force

# Copy new pages folder
Copy-Item -Path "path\to\extracted\frontend\src\pages" -Destination "frontend\src\" -Recurse -Force
```

### Step 4: Verify File Structure

Your `frontend/src` should now look like:

```
frontend/src/
├── components/
│   ├── QuestionsView.jsx
│   ├── CompetenciesView.jsx
│   ├── JobProfilesView.jsx
│   └── SuggestionsView.jsx
├── pages/
│   ├── HomePage.js          # NEW
│   ├── CVAnalysisPage.js    # NEW
│   ├── ShortlistsPage.js    # NEW
│   └── SettingsPage.js      # NEW
├── services/
│   └── api.js
├── App.js                    # UPDATED
├── App.css                   # UPDATED
└── index.jsx
```

### Step 5: Start the App

```powershell
npm start
```

## 🎯 Features by Page

### Home Page
- **Large tile** for "Start Interview" (emphasized)
- **Regular tiles** for all other features
- **Search bar** at top left (contextual search ready)
- **Selectum branding** at top right with accent line
- **Smooth hover animations** on all tiles

### Question Bank (Updated)
- Same functionality as before
- Now wrapped in new page container
- "Back to Home" button
- Consistent with new design system

### Competencies (Updated)
- Same functionality as before
- New visual treatment
- Consistent styling

### Job Profiles (Updated)
- Same functionality as before
- Better visual hierarchy
- Consistent with home page

### Start Interview (Updated)
- This is your existing Suggestions view
- Now accessed from prominent home tile
- Same matching algorithm
- Better visual presentation

### CV Analysis (New - Placeholder)
- File upload interface
- Ready for Claude AI integration
- Planned features documented

### Candidate Shortlists (New - Placeholder)
- List view with sample data
- Ready for full implementation
- Feature list documented

### Settings (New - Placeholder)
- Multi-section layout
- General, Account, Notifications, etc.
- Ready for configuration features

## 🎨 Design System

### Colors
- **Primary Background**: `#0a1628` (dark navy)
- **Secondary Background**: `#0f2847` (lighter navy)
- **Accent Color**: `#5B9BD5` (blue)
- **Text on Dark**: `#ffffff` (white)
- **Text on Light**: `#0a1628` (dark navy)
- **Muted Text**: `#506070` (gray)

### Typography
- **Headings**: Light weight (300-400)
- **Body**: System font stack
- **Buttons**: Medium weight (500)

### Spacing
- **Tile gaps**: 2rem (32px)
- **Page padding**: 3rem (48px)
- **Card padding**: 2.5rem (40px)

## 🔧 Customization

### Changing Tile Colors

In `App.css`, find `.tile` and modify:
```css
.tile {
  background: linear-gradient(135deg, #your-color-1, #your-color-2);
}
```

### Changing Accent Color

Search and replace `#5B9BD5` with your preferred color throughout `App.css`.

### Adjusting Tile Size

In `App.css`, modify `.tiles-grid`:
```css
.tiles-grid {
  grid-template-columns: repeat(auto-fit, minmax(YOUR-SIZE, 1fr));
}
```

### Making All Tiles Same Size

In `HomePage.js`, remove `size: 'large'` from the "Start Interview" tile object.

## 🐛 Troubleshooting

**Issue: Icons not showing**
```powershell
npm install lucide-react --save
```

**Issue: Styles not applying**
- Clear browser cache (Ctrl+Shift+R)
- Check that App.css was copied correctly
- Verify no CSS conflicts with old styles

**Issue: Pages not navigating**
- Check that all page files were copied
- Verify imports in App.js
- Check browser console for errors

**Issue: Tile layout broken**
- Check viewport width
- Responsive breakpoints at 768px and 1200px
- Verify CSS grid support in browser

## 📱 Responsive Design

The design automatically adapts:
- **Desktop**: Multi-column tile grid
- **Tablet**: 2-column grid
- **Mobile**: Single column, stacked tiles

## 🚀 Next Steps

### Implement CV Analysis
1. Integrate Claude API for text extraction
2. Add skill parsing logic
3. Implement job profile matching
4. Create results view

### Implement Candidate Shortlists
1. Create shortlist data model
2. Add CRUD operations
3. Implement candidate management
4. Add comparison features

### Implement Search
1. Create search index
2. Add contextual filtering
3. Implement results display
4. Add keyboard shortcuts

### Add Authentication
1. Design login screen
2. Implement auth flow
3. Add user management
4. Set up permissions

## 💡 Tips

- All placeholder pages have "Coming Soon" sections documenting planned features
- The design system is consistent - use same patterns for new features
- Icons from `lucide-react` - browse at https://lucide.dev
- Color scheme chosen for professionalism and accessibility

---

**Enjoy your beautiful new Selectum interface!** 🎉
