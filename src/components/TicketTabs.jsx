import React from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

const tabs = [
  { name: 'Ticket Bookings', path: '/ticket-booking' },
  { name: 'Add Ticket', path: '/ticket-booking/add-ticket' },
  { name: 'Booking History', path: '/payment/booking-history' },
  { name: 'Ticket Details', path: '/ticket-booking/detail' },
];

export default function TicketTabs({ activeName }) {
  return (
    <div className="row mb-3">
      <div className="d-flex flex-wrap justify-content-between align-items-center w-100">
        <nav className="nav flex-wrap gap-2">
          {tabs.map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={({ isActive }) =>
                `nav-link btn btn-link text-decoration-none px-0 me-3 ${
                  isActive || activeName === tab.name ? 'text-primary fw-semibold' : 'text-muted'
                }`
              }
              style={{ backgroundColor: 'transparent' }}
            >
              {tab.name}
            </NavLink>
          ))}
        </nav>

        <div className="input-group" style={{ maxWidth: '300px' }}>
          <input type="text" className="form-control" placeholder="Search tickets..." />
        </div>
      </div>
    </div>
  );
}
