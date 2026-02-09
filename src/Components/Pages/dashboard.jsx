import React, { useState, useEffect } from 'react';
import './dashboard.css';

import Teachers from './Teachers';
import Students from './Student';
import Attendance from './Attendance';
import Finance from './Finance';
import Notice from './Notice';
import Calendar from './Calender';
import Library from './Library';
import Message from './message';

import studentData from '../database/students.json';
import teacherData from '../database/teachers.json';
import staffData from '../database/staff.json';
import awardData from '../database/awards.json';
import attendanceData from '../database/attendance.json';
import earningData from '../database/earning.json';
import olympicStudentData from '../database/olympic_students.json';
import competitionData from '../database/competition.json';
import calendarData from '../database/calendar.json';
import messagesData from '../database/messages.json';
import studentActivityData from '../database/student_activity.json';
import noticeBoardData from '../database/notice_board.json';
import recentActivityData from '../database/recent_activity.json';

import dashboardIcon from '../../assets/icons/dashboard.png';
import teacherIcon from '../../assets/icons/teacher.png';
import studentIcon from '../../assets/icons/student.png';
import attendanceIcon from '../../assets/icons/attendence.png';
import financeIcon from '../../assets/icons/finance.png';
import noticeIcon from '../../assets/icons/notice.png';
import calendarIcon from '../../assets/icons/calendar.png';
import libraryIcon from '../../assets/icons/library.png';
import messagesIcon from '../../assets/icons/messages.png';
import profileIcon from '../../assets/icons/profile.png';
import settingIcon from '../../assets/icons/setting.png';
import logoutIcon from '../../assets/icons/logout.png';
import logo from '../../assets/logos/logo.main.png';
import humanIcon from '../../assets/icons/human_icon.png';
import olympicIcon from '../../assets/icons/olypmic.png';
import competitionIcon from '../../assets/icons/competition.png';
import adminlogo from '../../assets/icons/admin_logo.png';
import mailIcon from '../../assets/icons/mail.png';
import callIcon from '../../assets/icons/call.png';
import message from '../../assets/icons/Message.png';
import notification from '../../assets/icons/notification.png';
import studentActivity1 from '../../assets/icons/student_activity_1.png';
import studentActivity2 from '../../assets/icons/student_activity_2.png';
import studentActivity3 from '../../assets/icons/student_activity_3.png';
import noticeBoardIcon from '../../assets/icons/notice_board.png';

export default function Dashboard() {
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState('Grade 3');
  const [hoveredAttendance, setHoveredAttendance] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 1));
  const [hoveredDate, setHoveredDate] = useState(null);
  const [hoveredMonth, setHoveredMonth] = useState(null);

  const counts = {
    students: studentData?.length || 0,
    teachers: teacherData?.length || 0,
    staff: staffData?.length || 0,
    awards: awardData?.length || 0,
    olympic: olympicStudentData?.length || 0,
    competition: competitionData?.length || 0,
    boys: studentData?.filter(s => s.gender === 'Male').length || 0,
    girls: studentData?.filter(s => s.gender === 'Female').length || 0
  };

  const attendance = attendanceData.find(d => d.grade === selectedGrade)?.attendance || [];
  
  const genderPercents = {
    boys: counts.students ? Math.round((counts.boys / counts.students) * 100) : 0,
    girls: counts.students ? Math.round((counts.girls / counts.students) * 100) : 0
  };

  const chartData = {
    outerR: 80,
    innerR: 50,
    boysLength: counts.students ? (counts.boys / counts.students) * (2 * Math.PI * 80) : 0,
    girlsLength: counts.students ? (counts.girls / counts.students) * (2 * Math.PI * 50) : 0
  };

  const getWeekDays = (date) => {
    const start = new Date(date);
    start.setDate(date.getDate() - date.getDay());
    return Array.from({length: 7}, (_, i) => {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      return day;
    });
  };

  const weekDays = getWeekDays(currentDate);
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  
  const changeWeek = (direction) => {
    const next = new Date(currentDate);
    next.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
    if (next.getFullYear() === 2026) setCurrentDate(next);
  };

  const getEarningsData = () => {
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const fallback = {
      income: [450,520,480,600,720,680,750,800,860,920,980,1050],
      expense: [380,420,400,480,500,520,560,600,620,650,700,740]
    };
    
    let income = [], expense = [];
    if (earningData?.income && earningData?.expense) {
      income = earningData.income.map(v => Math.round(v / 1000));
      expense = earningData.expense.map(v => Math.round(v / 1000));
    } else if (earningData?.monthly) {
      income = earningData.monthly.map(m => Math.round((m.income || 0) / 1000));
      expense = earningData.monthly.map(m => Math.round((m.expense || 0) / 1000));
    }
    
    return {
      months,
      income: income.length ? income : fallback.income,
      expense: expense.length ? expense : fallback.expense
    };
  };

  const earnings = getEarningsData();
  const maxVal = Math.max(...earnings.income, ...earnings.expense);
  
  const createChartPath = (data) => {
    const chartW = 600, chartH = 200, pad = 20;
    const points = data.map((v, i) => [
      (i / (data.length - 1)) * (chartW - pad * 2) + pad,
      chartH - ((v / maxVal) * (chartH - pad * 2)) - pad
    ]);
    
    if (!points.length) return '';
    let path = `M ${points[0][0]} ${points[0][1]}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i - 1] || points[i];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2] || p2;
      const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
      const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
      const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2[0]} ${p2[1]}`;
    }
    return path;
  };

  const menuItems = [
    { icon: dashboardIcon, name: 'Dashboard' },
    { icon: teacherIcon, name: 'Teachers' },
    { icon: studentIcon, name: 'Students' },
    { icon: attendanceIcon, name: 'Attendance' },
    { icon: financeIcon, name: 'Finance' },
    { icon: noticeIcon, name: 'Notice' },
    { icon: calendarIcon, name: 'Calendar' },
    { icon: libraryIcon, name: 'Library' },
    { icon: messagesIcon, name: 'Message' }
  ];

  const otherItems = [
    { icon: profileIcon, name: 'Profile' },
    { icon: settingIcon, name: 'Setting' },
    { icon: logoutIcon, name: 'Log out' }
  ];

  const renderPage = () => {
    switch(activeItem) {
      case 'Teachers': return <Teachers />;
      case 'Students': return <Students />;
      case 'Attendance': return <Attendance />;
      case 'Finance': return <Finance />;
      case 'Notice': return <Notice />;
      case 'Calendar': return <Calendar />;
      case 'Library': return <Library />;
      case 'Message': return <Message />;
      default: return null;
    }
  };

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => document.body.style.overflow = '';
  }, [sidebarOpen]);

  return (
    <div className="dashboard-container">
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <img src={logo} alt="SchoolHub" className="logo" />
          <span className="logo-text">SchoolHub</span>
        </div>

        <div className="menu-section">
          <div className="menu-label">MENU</div>
          {menuItems.map((item, idx) => (
            <div
              key={idx}
              className={`menu-item ${activeItem === item.name ? 'active' : ''}`}
              onClick={() => setActiveItem(item.name)}
            >
              <img src={item.icon} alt={item.name} className="menu-icon" />
              <span className="menu-text">{item.name}</span>
            </div>
          ))}
        </div>

        <div className="menu-section">
          <div className="menu-label">OTHER</div>
          {otherItems.map((item, idx) => (
            <div key={idx} className="menu-item">
              <img src={item.icon} alt={item.name} className="menu-icon" />
              <span className="menu-text">{item.name}</span>
            </div>
          ))}
        </div>

        <div className="app-promotion">
          <div className="promo-content">
            <p>Let's Manage</p>
            <p>Your Data Better</p>
            <p>in Your Hand</p>
            <button className="download-btn">Download the App</button>
          </div>
        </div>
      </div>
      
      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="main-content">
        <div className="dashboard-header">
          <button 
            className="mobile-menu-btn" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            &#9776;
          </button>
          <div className="search-bar">
            <input type="text" placeholder="Search" />
          </div>
          <div className="header-right">
            <div className="header-icon-wrapper">
              <img src={message} alt="Messages" className="header-icon message-icon" />
            </div>
            <div className="header-icon-wrapper">
              <img src={notification} alt="Notifications" className="header-icon bell-icon" />
            </div>
            <div className="user-profile">
              <div className="user-info">
                <span className="user-name">Linda Adora</span>
                <span className="user-role">Admin</span>
              </div>
              <div>
                <img src={adminlogo} alt="Avatar" className="admin-logo" />
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          {activeItem !== 'Dashboard' ? renderPage() : (
            <>
              <div className="dashboard-cols">
                <div className="col-1">
                  <div className="stats-grid">
                    <div className="stat-card purple">
                      <div className="stat-number">{counts.students.toLocaleString()}</div>
                      <div className="stat-label">Students</div>
                    </div>
                    <div className="stat-card yellow">
                      <div className="stat-number">{counts.teachers.toLocaleString()}</div>
                      <div className="stat-label">Teachers</div>
                    </div>
                    <div className="stat-card purple">
                      <div className="stat-number">{counts.staff.toLocaleString()}</div>
                      <div className="stat-label">Staffs</div>
                    </div>
                    <div className="stat-card yellow">
                      <div className="stat-number">{counts.awards.toLocaleString()}</div>
                      <div className="stat-label">Awards</div>
                    </div>
                  </div>

                  <div className="col1-row2">
                    <div className="students-section">
                      <div className="section-header">
                        <h3>Students</h3>
                        <span className="section-menu">⋯</span>
                      </div>

                      <div className="students-chart">
                        <svg viewBox="0 0 200 200" className="donut-chart">
                          <circle cx="100" cy="100" r="80" fill="none" stroke="#F7F8FA" strokeWidth="20" />
                          <circle cx="100" cy="100" r="50" fill="none" stroke="#F7F8FA" strokeWidth="20" />
                          <circle cx="100" cy="100" r="80" fill="none" stroke="#C3EBFA" strokeWidth="20"
                            strokeDasharray={`${chartData.boysLength} ${2 * Math.PI * 80}`} transform="rotate(-90 100 100)" />
                          <circle cx="100" cy="100" r="50" fill="none" stroke="#FAE27C" strokeWidth="20"
                            strokeDasharray={`${chartData.girlsLength} ${2 * Math.PI * 50}`} transform="rotate(-90 100 100)" />
                        </svg>
                        <div className="chart-center">
                          <img src={humanIcon} alt="Students" className="human-icons" />
                        </div>
                      </div>

                      <div className="students-stats">
                        <div className="stat-item">
                          <span className="stat-dot" style={{ backgroundColor: '#C3EBFA' }}></span>
                          <div>
                            <div className="stat-value">{counts.boys.toLocaleString()}</div>
                            <div className="stat-desc">Boys ({genderPercents.boys}%)</div>
                          </div>
                        </div>
                        <div className="stat-item">
                          <span className="stat-dot" style={{ backgroundColor: '#FAE27C' }}></span>
                          <div>
                            <div className="stat-value">{counts.girls.toLocaleString()}</div>
                            <div className="stat-desc">Girls ({genderPercents.girls}%)</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="attendance-section">
                      <div className="section-header">
                        <h3>Attendance</h3>
                        <div className="attendance-filters">
                          <div className="filter-button">Weekly</div>
                          <select className="filter-button" value={selectedGrade} onChange={e => setSelectedGrade(e.target.value)}>
                            {attendanceData.map(ad => <option key={ad.grade} value={ad.grade}>{ad.grade}</option>)}
                          </select>
                        </div>
                      </div>

                      <div className="attendance-legend">
                        <span><span className="legend-dot yellow"></span>Total Present</span>
                        <span><span className="legend-dot blue"></span>Total Absent</span>
                      </div>

                      <div className="attendance-chart">
                        <div className="chart-y-axis">
                          <span>100</span>
                          <span>75</span>
                          <span>50</span>
                          <span>25</span>
                          <span>0</span>
                        </div>
                        <div className="chart-bars">
                          {attendance.map((d, i) => (
                            <div key={d.day} className="bar-group" 
                              onMouseEnter={() => setHoveredAttendance(i)} 
                              onMouseLeave={() => setHoveredAttendance(null)}>
                              <div className="bars">
                                <div className="bar yellow" style={{ height: `${d.present}%`, minHeight: d.present > 0 ? '15px' : '0' }}></div>
                                <div className="bar blue" style={{ height: `${d.absent}%`, minHeight: d.absent > 0 ? '15px' : '0' }}></div>
                              </div>
                              {hoveredAttendance === i && (
                                <div className="percentage-label">
                                  {d.present > 0 && <div>Present: {d.present}%</div>}
                                  {d.absent > 0 && <div>Absent: {d.absent}%</div>}
                                </div>
                              )}
                              <div className="bar-label">{d.day}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col1-row3">
                    <div className="earnings-section">
                      <div className="earnings-header">
                        <h3>Earnings</h3>
                        <div className="earnings-legend">
                          <span><span className="legend-dot cyan"></span>Income</span>
                          <span><span className="legend-dot purple"></span>Expense</span>
                        </div>
                        <span className="section-menu">⋯</span>
                      </div>

                      <div className="earnings-chart">
                        <div className="chart-y-labels">
                          <span>1000K</span>
                          <span>750K</span>
                          <span>500K</span>
                          <span>250K</span>
                          <span>0</span>
                        </div>

                        <div className="chart-area" onMouseLeave={() => setHoveredMonth(null)}>
                          <svg viewBox="0 0 600 200" className="line-chart">
                            <path d={createChartPath(earnings.expense)} fill="none" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            <path d={createChartPath(earnings.income)} fill="none" stroke="#C3EBFA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>

                          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex' }}>
                            {earnings.months.map((_, i) => (
                              <div key={i} style={{ flex: 1, cursor: 'pointer' }} onMouseEnter={() => setHoveredMonth(i)} />
                            ))}
                          </div>

                          {hoveredMonth !== null && (
                            <div className="tooltip" style={{ left: `${(hoveredMonth / 11) * 100}%`, top: '20%' }}>
                              <div className="tooltip-date">{earnings.months[hoveredMonth]} 14, 2030</div>
                              <div className="tooltip-value cyan">${earnings.income[hoveredMonth]}.000</div>
                              <div className="tooltip-value purple">${earnings.expense[hoveredMonth]}.000</div>
                            </div>
                          )}

                          <div className="chart-x-labels">
                            {earnings.months.map(m => <span key={m}>{m}</span>)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="earnings-stats-col">
                      <div className="earnings-card" style={{ backgroundColor: '#FFFFFF' }}>
                        <div className="card-icon cyan"><img src={olympicIcon} alt="Olympic" /></div>
                        <div className="card-info">
                          <div className="card-value">{counts.olympic.toLocaleString()}</div>
                          <div className="card-label">Olympic Students</div>
                        </div>
                      </div>

                      <div className="earnings-card" style={{ backgroundColor: '#FFFFFF' }}>
                        <div className="card-icon yellow"><img src={competitionIcon} alt="Competition" /></div>
                        <div className="card-info">
                          <div className="card-value">{counts.competition.toLocaleString()}</div>
                          <div className="card-label">Competition</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-2">
                  <div className="calendar-section">
                    <div className="calendar-header">
                      <button className="nav-btn" onClick={() => changeWeek('prev')}>&lt;</button>
                      <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
                      <button className="nav-btn" onClick={() => changeWeek('next')}>&gt;</button>
                    </div>

                    <div className="calendar-week">
                      {weekDays.map((d, i) => (
                        <div key={i} className="calendar-cell" 
                          onMouseEnter={() => setHoveredDate(i)} 
                          onMouseLeave={() => setHoveredDate(null)} 
                          style={{ backgroundColor: hoveredDate === i ? '#C3EBFA' : '' }}>
                          <span className="cell-day">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]}</span>
                          <span className="cell-date">{d.getDate()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="agenda-section">
                      <div className="agenda-header">
                        <h3>Agenda</h3>
                        <span className="section-menu">⋯</span>
                      </div>
                      <div className="agenda-items">
                        {calendarData.agenda.map((a, idx) => (
                          <div className="agenda-item" key={idx}>
                            <div className="agenda-time-col">{a.time}</div>
                            <div className="agenda-detail" style={{ backgroundColor: a.color }}>
                              <span className="agenda-grade">{a.grade}</span>
                              <span className="agenda-title">{a.title}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="messages-section">
                    <div className="messages-header">
                      <h3>Messages</h3>
                      <span className="view-all">View All</span>
                    </div>

                    <div className="messages-list">
                      {messagesData.map(msg => (
                        <div key={msg.id} className="message-item">
                          <div className="message-avatar"></div>
                          <div className="message-content">
                            <div className="message-header">
                              <span className="message-name">{msg.name}</span>
                              <span className="message-time">{msg.time}</span>
                            </div>
                            <div className="message-text">{msg.text}</div>
                          </div>
                          {msg.badge !== null && msg.badge !== undefined && (
                            <div className="message-badge" style={{ backgroundColor: '#CFCEFF' }}>{msg.badge}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bottom-section">
                <div className="student-activity">
                  <div className="section-header">
                    <h3>Student Activity</h3>
                    <span className="view-all">View All</span>
                  </div>

                  <div className="activity-list">
                    {studentActivityData.map(act => (
                      <div key={act.id} className="activity-item">
                        <div className={`activity-icon ${act.icon_color}`}>
                          <img src={{ studentActivity1, studentActivity2, studentActivity3 }[act.icon]} alt="act" />
                        </div>
                        <div className="activity-content">
                          <div className="activity-title">{act.title}</div>
                          <div className="activity-desc">{act.description}</div>
                          <div className="activity-time">{act.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="notice-board">
                  <div className="section-header">
                    <h3>Notice Board</h3>
                    <span className="section-menu">⋯</span>
                  </div>
                  <div className="notice-list">
                    {noticeBoardData.map(n => (
                      <div className="notice-item" key={n.id}>
                        <div className="notice-icon"><img src={noticeBoardIcon} alt="notice" /></div>
                        <div className="notice-content">
                          <div className="notice-title">{n.title}</div>
                          <div className="notice-author">{n.author}{n.role ? <><br />{n.role}</> : null}</div>
                        </div>
                        <div className="notice-date">{n.date}</div>
                        <div className="notice-count">{n.count}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="recent-activity">
                  <div className="section-header"><h3>Recent Activity</h3><span className="view-all">View All</span></div>
                  <div className="recent-header">Today</div>
                  <div className="recent-list">
                    {recentActivityData.map(r => (
                      <div className="recent-item" key={r.id}>
                        <div className="recent-avatar"></div>
                        <div className="recent-content">
                          <span className="recent-name">{r.name}</span>
                          {r.text_part1 && ` ${r.text_part1} `}
                          {r.highlight && <span className="recent-highlight">{r.highlight}</span>}
                          {r.text_part2 && ` ${r.text_part2}`}
                          <div className="recent-time">{r.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="footer">
                <div className="footer-left">
                  <div className="footer-contact"><img src={mailIcon} alt="email" className="footer-icon" /> <span>emailaddress@gmail.com</span></div>
                  <div className="footer-contact"><img src={callIcon} alt="phone" className="footer-icon" /> <span>+82 1234 5678</span></div>
                </div>
                <div className="footer-right"><span>Terms of Use</span><span>Privacy Policy</span><span>Copyright © Peterdraw</span></div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}