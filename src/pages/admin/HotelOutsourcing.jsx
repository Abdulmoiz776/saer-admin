import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Form, Badge, Modal, Alert, Tab, Tabs } from 'react-bootstrap';
import { Plus, Edit2, Trash2, Eye, DollarSign, TrendingUp, CheckCircle, AlertCircle, Copy, Filter, Download, BarChart3, MapPin, Calendar, Users, Zap } from 'lucide-react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import HotelsTabs from '../../components/HotelsTabs';
import '../../styles/hotel-outsourcing.css';

const HotelOutsourcing = () => {
  // Active Tab State
  const [activeTab, setActiveTab] = useState('list');

  // Outsourcing Records State
  const [outsourcingRecords, setOutsourcingRecords] = useState([
    {
      id: 1,
      booking_id: 101,
      booking_no: 'BKG-5001',
      hotel_name: 'Swissotel Al Maqam Makkah',
      room_type: 'Quad',
      room_no: '302',
      room_price: 450,
      currency: 'SAR',
      quantity: 1,
      check_in: '2025-12-05',
      check_out: '2025-12-10',
      nights: 5,
      total_cost: 2250,
      booking_sale_price: 35000,
      profit_loss: 32750,
      status: 'pending_payment',
      organization_owner: 'Saer.pk',
      organization_id: 1,
      branch: 'Karachi',
      branch_id: 2,
      agent_name: 'Ali Khan',
      passenger_name: 'Ahmed Hassan',
      remarks: 'Booked directly from outside source',
      linked_in_ledger: true,
      agent_notified: true,
      created_at: '2025-10-20',
      created_by: 12,
    },
    {
      id: 2,
      booking_id: 102,
      booking_no: 'BKG-5002',
      hotel_name: 'Hilton Makkah Convention',
      room_type: 'Double',
      room_no: '456',
      room_price: 380,
      currency: 'SAR',
      quantity: 2,
      check_in: '2025-12-08',
      check_out: '2025-12-13',
      nights: 5,
      total_cost: 3800,
      booking_sale_price: 48000,
      profit_loss: 44200,
      status: 'paid',
      organization_owner: 'Saer.pk',
      organization_id: 1,
      branch: 'Lahore',
      branch_id: 1,
      agent_name: 'Fatima Ahmad',
      passenger_name: 'Sara Malik, Usman Ahmed',
      remarks: 'Premium 5-star outsourced',
      linked_in_ledger: true,
      agent_notified: true,
      created_at: '2025-10-18',
      created_by: 15,
    },
    {
      id: 3,
      booking_id: 103,
      booking_no: 'BKG-5003',
      hotel_name: 'Makkah Hilton Resort',
      room_type: 'Triple',
      room_no: '789',
      room_price: 420,
      currency: 'SAR',
      quantity: 1,
      check_in: '2025-12-10',
      check_out: '2025-12-15',
      nights: 5,
      total_cost: 2100,
      booking_sale_price: 42000,
      profit_loss: 39900,
      status: 'pending_payment',
      organization_owner: 'Saer.pk',
      organization_id: 1,
      branch: 'Islamabad',
      branch_id: 3,
      agent_name: 'Hassan Ahmed',
      passenger_name: 'Muhammad Khan',
      remarks: 'Standard outsourced accommodation',
      linked_in_ledger: true,
      agent_notified: true,
      created_at: '2025-10-15',
      created_by: 8,
    },
    {
      id: 4,
      booking_id: 104,
      booking_no: 'BKG-5004',
      hotel_name: 'Dar Al Baraka Hotel',
      room_type: 'Sharing',
      room_no: '120',
      room_price: 200,
      currency: 'SAR',
      quantity: 4,
      check_in: '2025-12-12',
      check_out: '2025-12-17',
      nights: 5,
      total_cost: 4000,
      booking_sale_price: 50000,
      profit_loss: 46000,
      status: 'paid',
      organization_owner: 'Saer.pk',
      organization_id: 1,
      branch: 'Karachi',
      branch_id: 2,
      agent_name: 'Zara Siddiqui',
      passenger_name: '4 Passengers',
      remarks: 'Budget outsourced option',
      linked_in_ledger: true,
      agent_notified: true,
      created_at: '2025-10-12',
      created_by: 5,
    },
    {
      id: 5,
      booking_id: 105,
      booking_no: 'BKG-5005',
      hotel_name: 'Ajyad Hotel Makkah',
      room_type: 'Twin',
      room_no: '567',
      room_price: 350,
      currency: 'SAR',
      quantity: 1,
      check_in: '2025-12-15',
      check_out: '2025-12-20',
      nights: 5,
      total_cost: 1750,
      booking_sale_price: 38000,
      profit_loss: 36250,
      status: 'pending_payment',
      organization_owner: 'Saer.pk',
      organization_id: 1,
      branch: 'Lahore',
      branch_id: 1,
      agent_name: 'Ali Khan',
      passenger_name: 'Fatima Noor',
      remarks: 'Outsourced budget accommodation',
      linked_in_ledger: true,
      agent_notified: true,
      created_at: '2025-10-10',
      created_by: 12,
    },
  ]);

  // Summary/Report Data
  const [reportData] = useState({
    total_outsourced_bookings: 5,
    total_outsourced_amount: 13900, // SAR
    total_paid: 6050,
    total_pending: 7850,
    total_booking_sales: 213000, // PKR
    total_profit: 199100,
    total_loss: 0,
    average_profit_margin: 93.4, // %
  });

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  // Form States
  const [outForm, setOutForm] = useState({
    booking_id: '',
    hotel_name: '',
    room_type: 'Quad',
    room_no: '',
    room_price: '',
    currency: 'SAR',
    quantity: 1,
    check_in: '',
    check_out: '',
    remarks: '',
  });

  const [paymentForm, setPaymentForm] = useState({
    status: 'paid',
    payment_date: new Date().toISOString().split('T')[0],
    payment_reference: '',
    remarks: '',
  });

  // Filters
  const [filters, setFilters] = useState({
    status: '',
    branch: '',
    hotel_name: '',
  });

  // Alert State
  const [alert, setAlert] = useState(null);

  // Statistics Component
  const StatsCard = ({ icon: Icon, title, value, color, subtitle }) => (
    <Card className={`stats-card stats-${color}`}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <small className="text-muted">{title}</small>
            <h4 className="mb-1">{value}</h4>
            {subtitle && <small className="text-secondary">{subtitle}</small>}
          </div>
          <Icon size={32} className={`text-${color}`} />
        </div>
      </Card.Body>
    </Card>
  );

  // Show Alert
  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  // Get Status Badge
  const getStatusBadge = (status) => {
    const badges = {
      paid: { bg: 'success', label: 'Paid ✓' },
      pending_payment: { bg: 'warning', label: 'Pending Payment' },
      cancelled: { bg: 'danger', label: 'Cancelled' },
    };
    return badges[status] || { bg: 'secondary', label: status };
  };

  // Calculate nights
  const calculateNights = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  // Handle Add Record
  const handleAddRecord = () => {
    setSelectedRecord(null);
    setOutForm({
      booking_id: '',
      hotel_name: '',
      room_type: 'Quad',
      room_no: '',
      room_price: '',
      currency: 'SAR',
      quantity: 1,
      check_in: '',
      check_out: '',
      remarks: '',
    });
    setShowAddModal(true);
  };

  // Handle Save Record
  const handleSaveRecord = () => {
    if (!outForm.booking_id || !outForm.hotel_name || !outForm.room_price || !outForm.check_in || !outForm.check_out) {
      showAlert('danger', 'Please fill all required fields');
      return;
    }

    const nights = calculateNights(outForm.check_in, outForm.check_out);
    const totalCost = parseFloat(outForm.room_price) * parseInt(outForm.quantity) * nights;

    const newRecord = {
      id: Math.max(...outsourcingRecords.map(r => r.id), 0) + 1,
      booking_id: parseInt(outForm.booking_id),
      booking_no: `BKG-${parseInt(outForm.booking_id) + 5000}`,
      hotel_name: outForm.hotel_name,
      room_type: outForm.room_type,
      room_no: outForm.room_no,
      room_price: parseFloat(outForm.room_price),
      currency: outForm.currency,
      quantity: parseInt(outForm.quantity),
      check_in: outForm.check_in,
      check_out: outForm.check_out,
      nights: nights,
      total_cost: totalCost,
      booking_sale_price: 0, // To be filled from booking API
      profit_loss: 0,
      status: 'pending_payment',
      organization_owner: 'Saer.pk',
      organization_id: 1,
      branch: 'Karachi',
      branch_id: 2,
      agent_name: 'Agent Name',
      passenger_name: 'Passenger Name',
      remarks: outForm.remarks,
      linked_in_ledger: true,
      agent_notified: true,
      created_at: new Date().toISOString().split('T')[0],
      created_by: 1,
    };

    setOutsourcingRecords([...outsourcingRecords, newRecord]);
    showAlert('success', 'Outsourced hotel record created successfully. Ledger entry auto-created.');
    setShowAddModal(false);
  };

  // Handle View Record
  const handleViewRecord = (record) => {
    setSelectedRecord(record);
    setShowViewModal(true);
  };

  // Handle Delete Record
  const handleDeleteRecord = (id) => {
    if (window.confirm('Are you sure you want to delete this outsourced hotel record?')) {
      setOutsourcingRecords(outsourcingRecords.filter(r => r.id !== id));
      showAlert('success', 'Outsourced hotel record deleted successfully');
    }
  };

  // Handle Payment Status Update
  const handlePaymentClick = (record) => {
    setSelectedRecord(record);
    setPaymentForm({
      status: record.status === 'paid' ? 'pending_payment' : 'paid',
      payment_date: new Date().toISOString().split('T')[0],
      payment_reference: '',
      remarks: '',
    });
    setShowPaymentModal(true);
  };

  // Handle Save Payment
  const handleSavePayment = () => {
    setOutsourcingRecords(outsourcingRecords.map(r => 
      r.id === selectedRecord.id 
        ? { ...r, status: paymentForm.status }
        : r
    ));
    showAlert('success', `Payment status updated. Ledger entry ${paymentForm.status === 'paid' ? 'settled' : 'moved to pending payables'}.`);
    setShowPaymentModal(false);
  };

  // Filtered Records
  const filteredRecords = outsourcingRecords.filter(r => {
    if (filters.status && r.status !== filters.status) return false;
    if (filters.branch && r.branch !== filters.branch) return false;
    if (filters.hotel_name && !r.hotel_name.toLowerCase().includes(filters.hotel_name.toLowerCase())) return false;
    return true;
  });

  // Calculate totals for filtered records
  const filterTotals = {
    total_cost: filteredRecords.reduce((sum, r) => sum + r.total_cost, 0),
    total_paid: filteredRecords.filter(r => r.status === 'paid').reduce((sum, r) => sum + r.total_cost, 0),
    total_pending: filteredRecords.filter(r => r.status === 'pending_payment').reduce((sum, r) => sum + r.total_cost, 0),
  };

  return (
    <>
    <div className="min-vh-100" style={{ fontFamily: "Poppins, sans-serif" }}>
      <div className="row g-0">
        <div className="col-12 col-lg-2">
          <Sidebar />
        </div>
        <div className="col-12 col-lg-10">
          <div className="container-fluid">
            <Header />
            <div className="px-3 px-lg-4 my-3">
              <HotelsTabs />
              {alert && (
                <Alert variant={alert.type} onClose={() => setAlert(null)} dismissible className="mb-4">
                  {alert.message}
                </Alert>
              )}

              {/* Header */}
              <Row className="mb-4">
            <Col>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h2 className="mb-1">Hotel Outsourcing Management</h2>
                  <p className="text-muted mb-0">Track external hotel bookings, payments, and profit/loss calculations</p>
                </div>
                <div className="d-flex gap-2">
                  <Button variant="outline-secondary" size="sm">
                    <Download size={18} className="me-2" />
                    Export Report
                  </Button>
                </div>
              </div>
            </Col>
          </Row>

          {/* Navigation Tabs */}
          <Row className="mb-4">
            <Col>
              <div className="outsourcing-tabs">
                <button
                  className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
                  onClick={() => setActiveTab('list')}
                >
                  <MapPin size={18} className="me-2" />
                  Outsourced Hotels
                </button>
                <button
                  className={`tab-btn ${activeTab === 'payment' ? 'active' : ''}`}
                  onClick={() => setActiveTab('payment')}
                >
                  <DollarSign size={18} className="me-2" />
                  Payment Tracking
                </button>
                <button
                  className={`tab-btn ${activeTab === 'report' ? 'active' : ''}`}
                  onClick={() => setActiveTab('report')}
                >
                  <BarChart3 size={18} className="me-2" />
                  Reports & Analytics
                </button>
              </div>
            </Col>
          </Row>

          {/* ==================== LIST TAB ==================== */}
          {activeTab === 'list' && (
            <>
              {/* Stats */}
              <Row className="mb-4">
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard icon={MapPin} title="Total Outsourced" value={outsourcingRecords.length} color="primary" subtitle="Active records" />
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard icon={DollarSign} title="Total Outsource Cost" value={`SAR ${filterTotals.total_cost.toLocaleString()}`} color="warning" />
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard icon={CheckCircle} title="Paid" value={outsourcingRecords.filter(r => r.status === 'paid').length} color="success" subtitle={`SAR ${filterTotals.total_paid.toLocaleString()}`} />
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard icon={AlertCircle} title="Pending Payment" value={outsourcingRecords.filter(r => r.status === 'pending_payment').length} color="danger" subtitle={`SAR ${filterTotals.total_pending.toLocaleString()}`} />
                </Col>
              </Row>

              {/* Filters */}
              <Card className="outsourcing-card mb-4">
                <Card.Header>
                  <Card.Title className="mb-0">Filters</Card.Title>
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col md={3} className="mb-3">
                      <Form.Group>
                        <Form.Label>Status</Form.Label>
                        <Form.Select
                          value={filters.status}
                          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                          size="sm"
                        >
                          <option value="">All Status</option>
                          <option value="paid">Paid</option>
                          <option value="pending_payment">Pending Payment</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={3} className="mb-3">
                      <Form.Group>
                        <Form.Label>Branch</Form.Label>
                        <Form.Select
                          value={filters.branch}
                          onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
                          size="sm"
                        >
                          <option value="">All Branches</option>
                          <option value="Karachi">Karachi</option>
                          <option value="Lahore">Lahore</option>
                          <option value="Islamabad">Islamabad</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={3} className="mb-3">
                      <Form.Group>
                        <Form.Label>Hotel Name</Form.Label>
                        <Form.Control
                          type="text"
                          value={filters.hotel_name}
                          onChange={(e) => setFilters({ ...filters, hotel_name: e.target.value })}
                          placeholder="Search hotel"
                          size="sm"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={3} className="mb-3">
                      <Form.Group>
                        <Form.Label>&nbsp;</Form.Label>
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => setFilters({ status: '', branch: '', hotel_name: '' })}
                          className="w-100"
                        >
                          Clear Filters
                        </Button>
                      </Form.Group>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              {/* Records Table */}
              <Card className="outsourcing-card">
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <div>
                    <Card.Title className="mb-0">Outsourced Hotel Records</Card.Title>
                  </div>
                  <Button variant="primary" size="sm" onClick={handleAddRecord}>
                    <Plus size={18} className="me-2" />
                    Add Outsource
                  </Button>
                </Card.Header>
                <Card.Body className="p-0">
                  <Table hover responsive className="mb-0">
                    <thead>
                      <tr>
                        <th>Booking</th>
                        <th>Hotel Name</th>
                        <th>Room Details</th>
                        <th>Dates</th>
                        <th>Cost (SAR)</th>
                        <th>Profit</th>
                        <th>Agent</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRecords.map(record => (
                        <tr key={record.id}>
                          <td>
                            <strong>{record.booking_no}</strong>
                            <br />
                            <small className="text-muted">{record.passenger_name}</small>
                          </td>
                          <td>
                            <strong>{record.hotel_name}</strong>
                            <br />
                            <small className="text-muted">Rm: {record.room_no}</small>
                          </td>
                          <td>
                            <div>
                              <small>
                                <strong>{record.room_type}</strong>
                                <br />
                                Qty: {record.quantity} | {record.nights} nights
                              </small>
                            </div>
                          </td>
                          <td>
                            <small>
                              {new Date(record.check_in).toLocaleDateString()} - {new Date(record.check_out).toLocaleDateString()}
                            </small>
                          </td>
                          <td>
                            <strong>SAR {record.total_cost.toLocaleString()}</strong>
                          </td>
                          <td>
                            <div className={record.profit_loss > 0 ? 'text-success' : 'text-danger'}>
                              <strong>SAR {record.profit_loss.toLocaleString()}</strong>
                            </div>
                          </td>
                          <td>
                            <small>{record.agent_name}</small>
                            <br />
                            <small className="text-muted">{record.branch}</small>
                          </td>
                          <td>
                            <Badge bg={getStatusBadge(record.status).bg}>
                              {getStatusBadge(record.status).label}
                            </Badge>
                          </td>
                          <td>
                            <div className="action-buttons">
                              <Button
                                variant="outline-info"
                                size="sm"
                                onClick={() => handleViewRecord(record)}
                                title="View"
                              >
                                <Eye size={16} />
                              </Button>
                              <Button
                                variant={record.status === 'paid' ? 'outline-warning' : 'success'}
                                size="sm"
                                onClick={() => handlePaymentClick(record)}
                                title={record.status === 'paid' ? 'Mark Pending' : 'Mark Paid'}
                              >
                                {record.status === 'paid' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
                              </Button>
                              <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => handleDeleteRecord(record.id)}
                                title="Delete"
                              >
                                <Trash2 size={16} />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            </>
          )}

          {/* ==================== PAYMENT TAB ==================== */}
          {activeTab === 'payment' && (
            <>
              {/* Stats */}
              <Row className="mb-4">
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard icon={DollarSign} title="Total Cost" value={`SAR ${reportData.total_outsourced_amount.toLocaleString()}`} color="warning" />
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard icon={CheckCircle} title="Total Paid" value={`SAR ${reportData.total_paid.toLocaleString()}`} color="success" />
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard icon={AlertCircle} title="Total Pending" value={`SAR ${reportData.total_pending.toLocaleString()}`} color="danger" />
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard icon={Zap} title="Payment Rate" value={`${((reportData.total_paid / reportData.total_outsourced_amount) * 100).toFixed(1)}%`} color="info" subtitle="Amount paid" />
                </Col>
              </Row>

              {/* Payment Status Overview */}
              <Card className="outsourcing-card">
                <Card.Header>
                  <Card.Title className="mb-0">Payment Status Summary</Card.Title>
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col md={6} className="mb-4">
                      <h6>Payment Distribution</h6>
                      <div className="status-item mb-3">
                        <div className="d-flex justify-content-between mb-2">
                          <span>Paid Hotels</span>
                          <strong>{outsourcingRecords.filter(r => r.status === 'paid').length} records</strong>
                        </div>
                        <div className="progress" style={{ height: '6px' }}>
                          <div className="progress-bar bg-success" style={{ width: '60%' }}></div>
                        </div>
                      </div>
                      <div className="status-item">
                        <div className="d-flex justify-content-between mb-2">
                          <span>Pending Hotels</span>
                          <strong>{outsourcingRecords.filter(r => r.status === 'pending_payment').length} records</strong>
                        </div>
                        <div className="progress" style={{ height: '6px' }}>
                          <div className="progress-bar bg-warning" style={{ width: '40%' }}></div>
                        </div>
                      </div>
                    </Col>
                    <Col md={6} className="mb-4">
                      <h6>Financial Overview (SAR)</h6>
                      <div className="status-item mb-3">
                        <div className="d-flex justify-content-between mb-2">
                          <span>Total Outsource Cost</span>
                          <strong>SAR {reportData.total_outsourced_amount.toLocaleString()}</strong>
                        </div>
                      </div>
                      <div className="status-item mb-3">
                        <div className="d-flex justify-content-between mb-2">
                          <span>Amount Paid</span>
                          <strong className="text-success">SAR {reportData.total_paid.toLocaleString()}</strong>
                        </div>
                      </div>
                      <div className="status-item">
                        <div className="d-flex justify-content-between mb-2">
                          <span>Amount Pending</span>
                          <strong className="text-danger">SAR {reportData.total_pending.toLocaleString()}</strong>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              {/* Pending Payables List */}
              <Card className="outsourcing-card mt-4">
                <Card.Header>
                  <Card.Title className="mb-0">Pending Payables (Action Required)</Card.Title>
                </Card.Header>
                <Card.Body className="p-0">
                  <Table hover responsive className="mb-0">
                    <thead>
                      <tr>
                        <th>Hotel Name</th>
                        <th>Booking</th>
                        <th>Amount (SAR)</th>
                        <th>Branch</th>
                        <th>Created Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {outsourcingRecords.filter(r => r.status === 'pending_payment').map(record => (
                        <tr key={record.id}>
                          <td><strong>{record.hotel_name}</strong></td>
                          <td>{record.booking_no}</td>
                          <td><strong className="text-danger">SAR {record.total_cost.toLocaleString()}</strong></td>
                          <td>{record.branch}</td>
                          <td>{record.created_at}</td>
                          <td>
                            <Button
                              variant="success"
                              size="sm"
                              onClick={() => handlePaymentClick(record)}
                            >
                              Mark as Paid
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            </>
          )}

          {/* ==================== REPORT TAB ==================== */}
          {activeTab === 'report' && (
            <>
              {/* Summary Statistics */}
              <Row className="mb-4">
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard
                    icon={MapPin}
                    title="Total Outsourced"
                    value={reportData.total_outsourced_bookings}
                    color="primary"
                    subtitle="Hotel bookings"
                  />
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard
                    icon={DollarSign}
                    title="Total Outsource Cost"
                    value={`SAR ${reportData.total_outsourced_amount.toLocaleString()}`}
                    color="warning"
                    subtitle="External spend"
                  />
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard
                    icon={TrendingUp}
                    title="Total Profit"
                    value={`SAR ${reportData.total_profit.toLocaleString()}`}
                    color="success"
                    subtitle="Combined profit"
                  />
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <StatsCard
                    icon={BarChart3}
                    title="Avg Profit Margin"
                    value={`${reportData.average_profit_margin}%`}
                    color="info"
                    subtitle="Per booking"
                  />
                </Col>
              </Row>

              {/* Detailed Analytics */}
              <Row>
                <Col lg={6} className="mb-4">
                  <Card className="outsourcing-card">
                    <Card.Header>
                      <Card.Title className="mb-0">Outsourcing by Room Type</Card.Title>
                    </Card.Header>
                    <Card.Body>
                      {['Quad', 'Double', 'Triple', 'Twin', 'Sharing'].map(type => {
                        const count = outsourcingRecords.filter(r => r.room_type === type).length;
                        const cost = outsourcingRecords.filter(r => r.room_type === type).reduce((sum, r) => sum + r.total_cost, 0);
                        return (
                          <div key={type} className="mb-3">
                            <div className="d-flex justify-content-between mb-2">
                              <span>{type}</span>
                              <small className="text-muted">{count} bookings | SAR {cost.toLocaleString()}</small>
                            </div>
                            <div className="progress" style={{ height: '6px' }}>
                              <div 
                                className="progress-bar" 
                                style={{ width: `${(count / outsourcingRecords.length) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </Card.Body>
                  </Card>
                </Col>

                <Col lg={6} className="mb-4">
                  <Card className="outsourcing-card">
                    <Card.Header>
                      <Card.Title className="mb-0">Outsourcing by Branch</Card.Title>
                    </Card.Header>
                    <Card.Body>
                      {['Karachi', 'Lahore', 'Islamabad'].map(branch => {
                        const count = outsourcingRecords.filter(r => r.branch === branch).length;
                        const cost = outsourcingRecords.filter(r => r.branch === branch).reduce((sum, r) => sum + r.total_cost, 0);
                        return (
                          <div key={branch} className="mb-3">
                            <div className="d-flex justify-content-between mb-2">
                              <span>{branch}</span>
                              <small className="text-muted">{count} bookings | SAR {cost.toLocaleString()}</small>
                            </div>
                            <div className="progress" style={{ height: '6px' }}>
                              <div 
                                className="progress-bar bg-info" 
                                style={{ width: `${(count / outsourcingRecords.length) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              {/* Profit/Loss Breakdown */}
              <Card className="outsourcing-card">
                <Card.Header>
                  <Card.Title className="mb-0">Profit/Loss Breakdown</Card.Title>
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col md={4} className="text-center mb-3">
                      <div className="breakdown-box">
                        <div className="breakdown-value text-primary">SAR {reportData.total_booking_sales.toLocaleString()}</div>
                        <div className="breakdown-label">Total Booking Sales</div>
                      </div>
                    </Col>
                    <Col md={4} className="text-center mb-3">
                      <div className="breakdown-box">
                        <div className="breakdown-value text-danger">-SAR {reportData.total_outsourced_amount.toLocaleString()}</div>
                        <div className="breakdown-label">Outsource Cost</div>
                      </div>
                    </Col>
                    <Col md={4} className="text-center mb-3">
                      <div className="breakdown-box">
                        <div className="breakdown-value text-success">=SAR {reportData.total_profit.toLocaleString()}</div>
                        <div className="breakdown-label">Net Profit</div>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </>
          )}

          {/* ==================== MODALS ==================== */}

          {/* Add Outsource Modal */}
          <Modal show={showAddModal} onHide={() => setShowAddModal(false)} size="lg">
            <Modal.Header closeButton>
              <Modal.Title>Add Outsourced Hotel</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Booking ID *</Form.Label>
                      <Form.Control
                        type="number"
                        value={outForm.booking_id}
                        onChange={(e) => setOutForm({ ...outForm, booking_id: e.target.value })}
                        placeholder="e.g., 101"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Hotel Name *</Form.Label>
                      <Form.Control
                        type="text"
                        value={outForm.hotel_name}
                        onChange={(e) => setOutForm({ ...outForm, hotel_name: e.target.value })}
                        placeholder="e.g., Swissotel Al Maqam"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Room Type *</Form.Label>
                      <Form.Select
                        value={outForm.room_type}
                        onChange={(e) => setOutForm({ ...outForm, room_type: e.target.value })}
                      >
                        <option value="Quad">Quad</option>
                        <option value="Double">Double</option>
                        <option value="Triple">Triple</option>
                        <option value="Twin">Twin</option>
                        <option value="Sharing">Sharing</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Room No</Form.Label>
                      <Form.Control
                        type="text"
                        value={outForm.room_no}
                        onChange={(e) => setOutForm({ ...outForm, room_no: e.target.value })}
                        placeholder="e.g., 302"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Price (SAR) *</Form.Label>
                      <Form.Control
                        type="number"
                        value={outForm.room_price}
                        onChange={(e) => setOutForm({ ...outForm, room_price: e.target.value })}
                        placeholder="e.g., 450"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Qty</Form.Label>
                      <Form.Control
                        type="number"
                        min="1"
                        value={outForm.quantity}
                        onChange={(e) => setOutForm({ ...outForm, quantity: e.target.value })}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Check-In *</Form.Label>
                      <Form.Control
                        type="date"
                        value={outForm.check_in}
                        onChange={(e) => setOutForm({ ...outForm, check_in: e.target.value })}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Check-Out *</Form.Label>
                      <Form.Control
                        type="date"
                        value={outForm.check_out}
                        onChange={(e) => setOutForm({ ...outForm, check_out: e.target.value })}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group>
                  <Form.Label>Remarks</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={outForm.remarks}
                    onChange={(e) => setOutForm({ ...outForm, remarks: e.target.value })}
                    placeholder="e.g., Booked directly from outside source"
                  />
                </Form.Group>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowAddModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSaveRecord}>
                Create Record (Auto-Ledger Entry)
              </Button>
            </Modal.Footer>
          </Modal>

          {/* View Record Modal */}
          <Modal show={showViewModal} onHide={() => setShowViewModal(false)} size="lg">
            <Modal.Header closeButton>
              <Modal.Title>Outsourced Hotel Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {selectedRecord && (
                <div>
                  <div className="row mb-3">
                    <div className="col-6">
                      <h6 className="mb-2 text-muted">Booking Information</h6>
                      <p className="mb-1"><strong>Booking No:</strong> {selectedRecord.booking_no}</p>
                      <p className="mb-1"><strong>Passenger:</strong> {selectedRecord.passenger_name}</p>
                      <p className="mb-1"><strong>Agent:</strong> {selectedRecord.agent_name}</p>
                    </div>
                    <div className="col-6">
                      <h6 className="mb-2 text-muted">Hotel Information</h6>
                      <p className="mb-1"><strong>Hotel Name:</strong> {selectedRecord.hotel_name}</p>
                      <p className="mb-1"><strong>Room Type:</strong> {selectedRecord.room_type} (#{selectedRecord.room_no})</p>
                      <p className="mb-1"><strong>Quantity:</strong> {selectedRecord.quantity} | <strong>Nights:</strong> {selectedRecord.nights}</p>
                    </div>
                  </div>
                  <hr />
                  <div className="row mb-3">
                    <div className="col-6">
                      <h6 className="mb-2 text-muted">Financial Details</h6>
                      <p className="mb-1"><strong>Price per Night:</strong> SAR {selectedRecord.room_price.toLocaleString()}</p>
                      <p className="mb-1"><strong>Total Cost:</strong> SAR {selectedRecord.total_cost.toLocaleString()}</p>
                      <p className="mb-1"><strong>Booking Sales:</strong> SAR {selectedRecord.booking_sale_price.toLocaleString()}</p>
                    </div>
                    <div className="col-6">
                      <h6 className="mb-2 text-muted">Profit/Loss Analysis</h6>
                      <p className="mb-1"><strong>Profit/Loss:</strong> <span className={selectedRecord.profit_loss > 0 ? 'text-success' : 'text-danger'}>SAR {selectedRecord.profit_loss.toLocaleString()}</span></p>
                      <p className="mb-1"><strong>Status:</strong> <Badge bg={getStatusBadge(selectedRecord.status).bg}>{getStatusBadge(selectedRecord.status).label}</Badge></p>
                      <p className="mb-1"><strong>Ledger:</strong> Linked ✓</p>
                    </div>
                  </div>
                  <hr />
                  <p className="mb-1"><strong>Check-In:</strong> {selectedRecord.check_in}</p>
                  <p className="mb-1"><strong>Check-Out:</strong> {selectedRecord.check_out}</p>
                  <p className="mb-1"><strong>Remarks:</strong> {selectedRecord.remarks}</p>
                </div>
              )}
            </Modal.Body>
          </Modal>

          {/* Payment Status Modal */}
          <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)}>
            <Modal.Header closeButton>
              <Modal.Title>Update Payment Status</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {selectedRecord && (
                <>
                  <div className="mb-4">
                    <h6 className="mb-2">Record Details</h6>
                    <div className="bg-light p-3 rounded">
                      <p className="mb-1"><strong>Hotel:</strong> {selectedRecord.hotel_name}</p>
                      <p className="mb-1"><strong>Amount:</strong> SAR {selectedRecord.total_cost.toLocaleString()}</p>
                      <p className="mb-0"><strong>Current Status:</strong> <Badge bg={getStatusBadge(selectedRecord.status).bg}>{getStatusBadge(selectedRecord.status).label}</Badge></p>
                    </div>
                  </div>

                  <Form>
                    <Form.Group className="mb-3">
                      <Form.Label>New Status *</Form.Label>
                      <Form.Select
                        value={paymentForm.status}
                        onChange={(e) => setPaymentForm({ ...paymentForm, status: e.target.value })}
                      >
                        <option value="paid">Mark as Paid</option>
                        <option value="pending_payment">Mark as Pending</option>
                      </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Payment Reference</Form.Label>
                      <Form.Control
                        type="text"
                        value={paymentForm.payment_reference}
                        onChange={(e) => setPaymentForm({ ...paymentForm, payment_reference: e.target.value })}
                        placeholder="e.g., TXN-12345, CHQ-789"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Payment Date</Form.Label>
                      <Form.Control
                        type="date"
                        value={paymentForm.payment_date}
                        onChange={(e) => setPaymentForm({ ...paymentForm, payment_date: e.target.value })}
                      />
                    </Form.Group>

                    <Form.Group>
                      <Form.Label>Remarks</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        value={paymentForm.remarks}
                        onChange={(e) => setPaymentForm({ ...paymentForm, remarks: e.target.value })}
                        placeholder="Optional remarks"
                      />
                    </Form.Group>
                  </Form>
                </>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>
                Cancel
              </Button>
              <Button 
                variant={paymentForm.status === 'paid' ? 'success' : 'warning'} 
                onClick={handleSavePayment}
              >
                Update Status (Auto-Ledger Update)
              </Button>
            </Modal.Footer>
          </Modal>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default HotelOutsourcing;
