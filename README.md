# Attendance Manager

A web-based attendance management system for teachers.

## Features

- ✅ Teacher authentication/login
- ✅ Add/Remove students
- ✅ Mark daily attendance
- ✅ View daily & monthly reports
- ✅ Data persistence (browser localStorage)
- ✅ Responsive design

## Versions

### 1. Simple Version (Frontend Only)
- **Location**: `/simple`
- **Technology**: HTML + CSS + JavaScript
- **Storage**: Browser localStorage
- **Use Case**: Quick prototyping, learning, local use
- **No server required** - Works offline!

### 2. Full Stack Version (Coming Soon)
- **Location**: `/fullstack`
- **Technology**: Node.js/Express + React
- **Storage**: MongoDB/PostgreSQL
- **Use Case**: Production-ready with secure authentication

## Quick Start - Simple Version

### Option 1: Direct File
1. Clone the repository:
   ```bash
   git clone https://github.com/pratikumargundawar/attendance-manager.git
   cd attendance-manager/simple
   ```
2. Open `index.html` in your browser
3. Login with any username/password (it's just a demo!)

### Option 2: Using Python Server
```bash
cd attendance-manager/simple
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

### Option 3: Using Node.js
```bash
cd attendance-manager/simple
npx http-server
```

## Usage

### Dashboard Features
1. **Add Student** - Add students to the roster
2. **Remove Student** - Remove students from the roster
3. **Mark Attendance** - Mark present students for a specific date
4. **Daily Report** - View attendance for a specific date
5. **Monthly Report** - View attendance statistics for a month
6. **View Students** - See all students in the roster

## Data Storage

- All data is stored in **browser localStorage**
- Data persists even after closing the browser
- Clear browser cache to reset data

## Default Login

- **Username**: Any username (e.g., `teacher`, `mr.smith`)
- **Password**: Any password (demo mode)
- This is just for demo purposes - no actual validation

## File Structure

```
simple/
├── index.html       # Main HTML file
├── styles.css       # Styling
└── script.js        # JavaScript logic
```

## Features in Detail

### Add Student
- Enter student name
- Automatic duplicate detection
- Real-time feedback

### Mark Attendance
- Select date
- Choose multiple students present
- Records automatically saved
- Can update attendance for past dates

### Reports
- **Daily Report**: Shows present/absent students for a specific date
- **Monthly Report**: Shows attendance percentage for each student

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Limitations

- Data stored only locally (not shared between devices)
- No user authentication (demo mode only)
- No backend - data doesn't persist across browsers

## Roadmap

- [ ] Full Stack version with backend
- [ ] User authentication with hashing
- [ ] Multiple teacher support
- [ ] Cloud data sync
- [ ] Export to PDF/CSV
- [ ] Mobile app

## License

MIT

## Support

For issues or suggestions, please create an issue on GitHub.
