# PayNext Careers - Job Application Portal

A static, beginner-friendly job application portal inspired by PayPal Careers, built entirely with HTML, CSS, and JavaScript.

## Project Overview

This is a complete, fully-functional static website that showcases a professional job application portal. It features a frame-based layout with navigation, authentication pages, and contact functionality.

## Features

✅ **Professional Design** - PayPal-inspired blue and white color scheme  
✅ **Frame-Based Layout** - HTML frameset with top, left, and right sections  
✅ **Navigation Menu** - Smooth page transitions with active link highlighting  
✅ **Authentication Pages** - Login, registration, and forgot password forms  
✅ **Form Validations** - Comprehensive JavaScript validations with user feedback  
✅ **Responsive Design** - Works on desktop and tablet devices  
✅ **No Backend** - Completely static - no server or database required  
✅ **Beginner-Friendly** - Well-commented code and clean structure

## File Structure

```
frontend/
├── index.html           # Main page with frameset layout
├── top.html             # Header with logo and title
├── left.html            # Navigation menu with links
├── home.html            # Home/landing page
├── login.html           # Login form page
├── register.html        # Registration form page
├── forgot.html          # Forgot password page
├── contact.html         # Contact us page
├── style.css            # All styling and design
└── script.js            # Form validations and interactions
```

## Pages Description

### 1. **Home (home.html)**
- Welcome banner
- Company information
- Benefits list
- Featured job positions
- Quick links to register or login

### 2. **Login (login.html)**
- Username and password fields
- Form validation
- Links to forgot password and registration
- Success/error alerts

### 3. **Registration (register.html)**
- Comprehensive registration form with:
  - Username, password, confirm password
  - Email and mobile number
  - Date of birth picker
  - Address textarea
  - Gender radio buttons
- Advanced validations:
  - Password matching
  - 10-digit mobile validation
  - Email format check
  - Age verification (18+)

### 4. **Forgot Password (forgot.html)**
- Email input field
- Sends password reset confirmation
- Links to login and registration

### 5. **Contact Us (contact.html)**
- Name, email, and message fields
- Form validation
- Additional contact information displayed

## Validations Implemented

### Login Form
- ✓ Username required
- ✓ Password required

### Registration Form
- ✓ Username (min 4 characters)
- ✓ Email format validation
- ✓ Password (min 6 characters)
- ✓ Password and confirm password match
- ✓ Mobile number (exactly 10 digits)
- ✓ Date of birth (18+ years old)
- ✓ Address required
- ✓ Gender selection required

### Forgot Password Form
- ✓ Email format validation

### Contact Form
- ✓ Name required
- ✓ Email format validation
- ✓ Message (min 10 characters)

## How to Use

1. **Open the Portal**
   ```
   Double-click index.html to open in your browser
   Or right-click → Open with → Your favorite browser
   ```

2. **Navigate the Site**
   - Click links in the left navigation menu
   - Pages load in the right frame
   - Active links are highlighted in blue

3. **Test the Forms**
   - **Login**: Try empty fields to see validation
   - **Register**: Fill all fields; password mismatch will trigger error
   - **Forgot Password**: Enter any email to see confirmation
   - **Contact**: Send a message with full details

4. **View Validations**
   - Try submitting forms with empty fields
   - Try invalid email formats
   - Try 9-digit or 11-digit mobile numbers
   - Try non-matching passwords
   - Try registering with a birthdate less than 18 years ago

## Browser Compatibility

- ✓ Chrome/Chromium
- ✓ Firefox
- ✓ Safari
- ✓ Edge
- ✓ Opera

**Note**: Framesets are deprecated in HTML5 but still widely supported. For production use, consider replacing with CSS Grid or modern layout techniques.

## Color Theme

| Element | Color | Hex Code |
|---------|-------|----------|
| Primary Blue | Dark Blue | #003087 |
| Secondary Blue | Sky Blue | #009cde |
| Background | Light Gray | #f5f5f5 |
| Text | Dark Gray | #333333 |
| Borders | Light Gray | #dddddd |

## JavaScript Features

- **Form Validation**: Real-time and submission-time validation
- **Error Highlighting**: Invalid fields highlighted in red
- **Active Navigation**: Highlights current page link
- **LocalStorage**: Remembers active navigation link
- **Age Calculation**: Verifies 18+ years old
- **Email Regex**: Validates email format
- **Mobile Regex**: Validates 10-digit mobile numbers
- **User Feedback**: Alert messages for all interactions

## Code Quality

- ✓ Well-commented code
- ✓ Consistent naming conventions
- ✓ Semantic HTML
- ✓ DRY principles in JavaScript
- ✓ Mobile-responsive CSS
- ✓ Professional styling
- ✓ Accessibility considerations

## Customization

### Change Company Name
Edit in `index.html`, `top.html`, and `style.css`

### Update Colors
Modify hex color codes in `style.css`:
- Primary: `#003087` → Your color
- Secondary: `#009cde` → Your color

### Add More Pages
1. Create new `.html` file
2. Add link in `left.html` with `target="rightFrame"`
3. Add corresponding CSS styling in `style.css`

### Modify Logo
Edit the SVG in `top.html` or replace with an image tag

## Future Enhancements

- Add backend API integration
- Implement database for user storage
- Add file upload for resumes
- Email notifications
- Payment gateway integration
- User dashboard
- Job search and filter functionality
- Application tracking

## Technical Notes

- **No External Libraries**: Pure HTML, CSS, JavaScript
- **No jQuery**: Vanilla JavaScript only
- **No Build Tools**: Works as-is, no compilation needed
- **No API Calls**: Completely static
- **No Database**: All data is client-side only

## Troubleshooting

**Issue**: Frameset not displaying properly
- **Solution**: Ensure all `.html` files are in the same directory
- **Alternative**: Use a web server (not file:// protocol)

**Issue**: Links not loading in right frame
- **Solution**: Check `target="rightFrame"` attribute in links
- **Ensure**: Frame name in `index.html` matches link target

**Issue**: CSS not applying
- **Solution**: Check file path is correct: `<link rel="stylesheet" href="style.css">`
- **Ensure**: All files are in the same folder

**Issue**: JavaScript validation not working
- **Solution**: Ensure `<script src="script.js"></script>` tag is present
- **Check**: Browser console (F12) for any errors

## License

This project is open-source and free to use for educational and commercial purposes.

## Author Notes

This portal is designed for learning purposes and demonstrates:
- HTML5 semantic markup
- CSS3 styling and responsive design
- JavaScript form handling and validation
- User experience best practices
- Professional design patterns

Perfect for:
- Frontend development beginners
- Portfolio projects
- Educational demonstrations
- Static site hosting
- Progressive enhancement starting point

---

**Version**: 1.0  
**Created**: 2026  
**Status**: Production Ready  

**Happy Coding! 🚀**
