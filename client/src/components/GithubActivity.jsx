import React, { useState } from 'react';
import { Calendar, GitCommit, Flame } from 'lucide-react';

const GithubActivity = () => {
  const [selectedDay, setSelectedDay] = useState(null);
  
  // Generate a mock array of 365 days (53 weeks * 7 days = 371 grid cells)
  const generateMockContributions = () => {
    const data = [];
    const date = new Date();
    date.setYear(date.getFullYear() - 1); // Start 1 year ago

    for (let i = 0; i < 371; i++) {
      const currentDate = new Date(date);
      currentDate.setDate(date.getDate() + i);

      // Random weight to generate contribution level (0 to 4)
      let level = 0;
      const rand = Math.random();
      if (rand > 0.85) level = 4;      // Heavy contribution
      else if (rand > 0.65) level = 3; // High contribution
      else if (rand > 0.4) level = 2;  // Medium contribution
      else if (rand > 0.15) level = 1; // Light contribution

      // Weekend dip
      if (currentDate.getDay() === 0 || currentDate.getDay() === 6) {
        if (Math.random() > 0.5) level = 0;
      }

      data.push({
        date: currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        count: level === 0 ? 0 : level * 2 + Math.floor(Math.random() * 3),
        level: level
      });
    }
    return data;
  };

  const [contributions] = useState(generateMockContributions());
  const totalContributions = contributions.reduce((sum, item) => sum + item.count, 0);

  // Return background color corresponding to contribution level
  const getCellColor = (level) => {
    switch (level) {
      case 0: return 'hsl(var(--border-color) / 0.4)';
      case 1: return 'rgba(38, 166, 91, 0.25)'; // Light Green
      case 2: return 'rgba(38, 166, 91, 0.5)';  // Medium Green
      case 3: return 'rgba(38, 166, 91, 0.75)'; // Dark Green
      case 4: return 'rgba(38, 166, 91, 1)';    // Glowing Green
      default: return 'hsl(var(--border-color))';
    }
  };

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="glass" style={{
      padding: '24px',
      borderRadius: 'var(--border-radius-md)',
      marginTop: '40px',
      width: '100%',
      overflowX: 'auto',
      animation: 'fadeInUp 1s ease'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={20} style={{ color: 'hsl(var(--accent))' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Open Source Activity</h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Flame size={16} style={{ color: 'orange' }} />
            <strong>{totalContributions} contributions</strong> in the last year
          </span>
        </div>
      </div>

      {/* The Activity Grid */}
      <div style={{ minWidth: '760px' }}>
        {/* Months labels */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '30px repeat(12, 1fr)',
          marginBottom: '6px',
          fontSize: '0.75rem',
          color: 'hsl(var(--text-secondary))',
          textAlign: 'center'
        }}>
          <div></div>
          {months.map((m, i) => <div key={i}>{m}</div>)}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {/* Days labels */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '4px 0',
            height: '110px',
            fontSize: '0.7rem',
            color: 'hsl(var(--text-secondary))',
            width: '22px'
          }}>
            <div>Mon</div>
            <div>Wed</div>
            <div>Fri</div>
          </div>

          {/* Grid Blocks */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(53, 12px)',
            gridTemplateRows: 'repeat(7, 12px)',
            gap: '3px',
            width: '100%'
          }}>
            {contributions.map((day, index) => (
              <div
                key={index}
                onClick={() => setSelectedDay(day)}
                onMouseEnter={() => setSelectedDay(day)}
                style={{
                  backgroundColor: getCellColor(day.level),
                  borderRadius: '2px',
                  cursor: 'pointer',
                  transition: 'transform 0.1s ease, box-shadow 0.1s ease',
                  transform: selectedDay?.date === day.date ? 'scale(1.3)' : 'none',
                  boxShadow: selectedDay?.date === day.date ? '0 0 8px rgba(38,166,91,0.6)' : 'none',
                  zIndex: selectedDay?.date === day.date ? 10 : 1
                }}
                title={`${day.count} commits on ${day.date}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Detail Card / Tooltip Display */}
      {selectedDay ? (
        <div style={{
          marginTop: '20px',
          padding: '12px 16px',
          borderRadius: 'var(--border-radius-sm)',
          backgroundColor: 'hsl(var(--border-color) / 0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '0.85rem',
          borderLeft: '3px solid #26a65b',
          animation: 'fadeIn 0.2s ease'
        }}>
          <GitCommit size={18} style={{ color: '#26a65b' }} />
          <span>
            <strong>{selectedDay.count} commits</strong> made on <strong>{selectedDay.date}</strong>
          </span>
          <span style={{
            fontSize: '0.75rem',
            color: 'hsl(var(--text-secondary))',
            marginLeft: 'auto'
          }}>
            Level: {['None', 'Light', 'Medium', 'High', 'Intense'][selectedDay.level]}
          </span>
        </div>
      ) : (
        <div style={{
          marginTop: '20px',
          fontSize: '0.8rem',
          color: 'hsl(var(--text-secondary))',
          textAlign: 'center',
          fontStyle: 'italic'
        }}>
          Hover or click on any contribution block above to view commit details.
        </div>
      )}
    </div>
  );
};

export default GithubActivity;
