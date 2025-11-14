import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Form, Button, Alert, Badge, Spinner, Modal, Table, Tabs, Tab } from "react-bootstrap";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import HotelsTabs from "../../components/HotelsTabs";
import RoomMapManager from "../../components/RoomMapManager";
import { 
  Hotel, Building, MapPin, Calendar, Users, DollarSign, 
  Plus, Edit2, Trash2, Eye, Search, Filter, CheckCircle, 
  XCircle, AlertCircle, Phone, Mail, Clock, BedDouble,
  Save, X
} from "lucide-react";
import axios from "axios";

const HotelAvailabilityManager = () => {
  // State management
  const [hotels, setHotels] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  
  // Selected items
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [hotelAvailability, setHotelAvailability] = useState(null);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [dateRange, setDateRange] = useState({
    date_from: new Date().toISOString().split('T')[0],
    date_to: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  });
  
  // Form states
  const [hotelForm, setHotelForm] = useState({
    city: "",
    name: "",
    address: "",
    google_location: "",
    contact_number: "",
    category: "ECO",
    distance: "",
    is_active: true,
    available_start_date: "",
    available_end_date: ""
  });
  
  const [roomForm, setRoomForm] = useState({
    room_type: "double",
    capacity: 2,
    price_per_night: "",
    available_rooms: 1,
    start_date: "",
    end_date: ""
  });

  // Get organization details
  const orgData = JSON.parse(localStorage.getItem("selectedOrganization"));
  const organizationId = orgData?.id;
  const token = localStorage.getItem("accessToken");

  // Room types configuration
  const roomTypes = [
    { value: "double", label: "Double Bed", capacity: 2, icon: "🛏️" },
    { value: "triple", label: "Triple Bed", capacity: 3, icon: "🛏️🛏️" },
    { value: "quad", label: "Quad Bed", capacity: 4, icon: "🛏️🛏️" },
    { value: "quint", label: "Quint Bed", capacity: 5, icon: "🛏️🛏️🛏️" }
  ];

  // Hotel categories
  const categories = [
    { value: "ECO", label: "Economy", color: "#6c757d" },
    { value: "STD", label: "Standard", color: "#0dcaf0" },
    { value: "DLX", label: "Deluxe", color: "#0d6efd" },
    { value: "PRM", label: "Premium", color: "#198754" },
    { value: "LUX", label: "Luxury", color: "#ffc107" }
  ];

  // Fetch cities
  const fetchCities = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/cities/`, {
        params: { organization: organizationId },
        headers: { Authorization: `Bearer ${token}` }
      });
      setCities(response.data);
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  };

  // Demo hotels data
  const demoHotels = [
    {
      id: 1,
      name: "Grand Makkah Hotel",
      city: { id: 1, name: "Makkah" },
      address: "Ajyad Street, Makkah",
      google_location: "https://goo.gl/maps/grand-makkah",
      contact_number: "+966-12-123-4567",
      category: "LUX",
      distance: "0.5",
      is_active: true,
      available_start_date: "2025-01-01",
      available_end_date: "2025-12-31",
      rooms: 45,
      available_rooms: 28
    },
    {
      id: 2,
      name: "Medina Sunrise Resort",
      city: { id: 2, name: "Medina" },
      address: "Prince Road, Medina",
      google_location: "https://goo.gl/maps/medina-sunrise",
      contact_number: "+966-14-987-6543",
      category: "PRM",
      distance: "2.0",
      is_active: true,
      available_start_date: "2025-01-01",
      available_end_date: "2025-12-31",
      rooms: 60,
      available_rooms: 42
    },
    {
      id: 3,
      name: "Jeddah Beach Hotel",
      city: { id: 3, name: "Jeddah" },
      address: "Corniche Road, Jeddah",
      google_location: "https://goo.gl/maps/jeddah-beach",
      contact_number: "+966-12-456-7890",
      category: "DLX",
      distance: "5.0",
      is_active: true,
      available_start_date: "2025-01-01",
      available_end_date: "2025-12-31",
      rooms: 80,
      available_rooms: 55
    },
    {
      id: 4,
      name: "Holy City Inn",
      city: { id: 1, name: "Makkah" },
      address: "Safa Street, Makkah",
      google_location: "https://goo.gl/maps/holy-city",
      contact_number: "+966-12-555-8888",
      category: "STD",
      distance: "1.0",
      is_active: true,
      available_start_date: "2025-01-01",
      available_end_date: "2025-12-31",
      rooms: 50,
      available_rooms: 35
    },
    {
      id: 5,
      name: "Prophet's Peace Hotel",
      city: { id: 2, name: "Medina" },
      address: "Al-Noor Street, Medina",
      google_location: "https://goo.gl/maps/prophets-peace",
      contact_number: "+966-14-222-3333",
      category: "ECO",
      distance: "3.5",
      is_active: true,
      available_start_date: "2025-01-01",
      available_end_date: "2025-12-31",
      rooms: 35,
      available_rooms: 20
    }
  ];

  // Fetch hotels
  const fetchHotels = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://127.0.0.1:8000/api/hotels/`, {
        params: { organization: organizationId },
        headers: { Authorization: `Bearer ${token}` }
      });
      setHotels(response.data && response.data.length > 0 ? response.data : demoHotels);
    } catch (error) {
      // If API fails, use demo hotels
      showAlert("warning", "Using demo hotels for preview");
      setHotels(demoHotels);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
    fetchHotels();
  }, []);

  // Show alert helper
  const showAlert = (type, message) => {
    setAlert({ show: true, type, message });
    setTimeout(() => setAlert({ show: false, type: "", message: "" }), 5000);
  };

  // Handle add hotel
  const handleAddHotel = async () => {
    try {
      const payload = {
        ...hotelForm,
        organization: organizationId
      };
      
      await axios.post(`http://127.0.0.1:8000/api/hotels/`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      showAlert("success", "Hotel added successfully!");
      setShowAddModal(false);
      fetchHotels();
      resetHotelForm();
    } catch (error) {
      showAlert("error", "Failed to add hotel");
    }
  };

  // Handle edit hotel
  const handleEditHotel = async () => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/hotels/${selectedHotel.id}/`,
        hotelForm,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      showAlert("success", "Hotel updated successfully!");
      setShowEditModal(false);
      fetchHotels();
    } catch (error) {
      showAlert("error", "Failed to update hotel");
    }
  };

  // Handle delete hotel
  const handleDeleteHotel = async () => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/hotels/${selectedHotel.id}/`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      showAlert("success", "Hotel deleted successfully!");
      setShowDeleteModal(false);
      fetchHotels();
    } catch (error) {
      showAlert("error", "Failed to delete hotel");
    }
  };

  // Fetch hotel availability with room/floor details
  const fetchHotelAvailability = async (hotelId) => {
    try {
      setAvailabilityLoading(true);
      const response = await axios.get(`http://127.0.0.1:8000/api/hotels/availability`, {
        params: {
          hotel_id: hotelId,
          date_from: dateRange.date_from,
          date_to: dateRange.date_to
        },
        headers: { Authorization: `Bearer ${token}` }
      });
      setHotelAvailability(response.data);
    } catch (error) {
      showAlert("error", "Failed to fetch hotel availability");
      console.error("Availability error:", error);
    } finally {
      setAvailabilityLoading(false);
    }
  };

  // Open availability modal
  const openAvailabilityModal = (hotel) => {
    setSelectedHotel(hotel);
    setShowAvailabilityModal(true);
    fetchHotelAvailability(hotel.id);
  };

  // Get room status badge
  const getRoomStatusBadge = (status) => {
    switch (status) {
      case "occupied":
        return <Badge bg="danger">Occupied</Badge>;
      case "partially_occupied":
        return <Badge bg="warning">Partially Occupied</Badge>;
      case "available":
        return <Badge bg="success">Available</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  // Reset forms
  const resetHotelForm = () => {
    setHotelForm({
      city: "",
      name: "",
      address: "",
      google_location: "",
      contact_number: "",
      category: "ECO",
      distance: "",
      is_active: true,
      available_start_date: "",
      available_end_date: ""
    });
  };

  // Open edit modal
  const openEditModal = (hotel) => {
    setSelectedHotel(hotel);
    setHotelForm({
      city: hotel.city,
      name: hotel.name,
      address: hotel.address,
      google_location: hotel.google_location || "",
      contact_number: hotel.contact_number || "",
      category: hotel.category,
      distance: hotel.distance || "",
      is_active: hotel.is_active,
      available_start_date: hotel.available_start_date || "",
      available_end_date: hotel.available_end_date || ""
    });
    setShowEditModal(true);
  };

  // Filter hotels
  const filteredHotels = hotels.filter(hotel => {
    const matchesSearch = hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hotel.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = !selectedCity || hotel.city === parseInt(selectedCity);
    return matchesSearch && matchesCity;
  });

  // Get city name
  const getCityName = (cityId) => {
    const city = cities.find(c => c.id === cityId);
    return city ? city.name : "Unknown";
  };

  // Get category badge
  const getCategoryBadge = (category) => {
    const cat = categories.find(c => c.value === category);
    return cat ? (
      <Badge style={{ backgroundColor: cat.color }}>{cat.label}</Badge>
    ) : <Badge bg="secondary">{category}</Badge>;
  };

  return (
    <>
    <div className="min-vh-100" style={{ fontFamily: "Poppins, sans-serif" }}>
      <div className="row g-0">
        {/* Sidebar */}
        <div className="col-12 col-lg-2">
          <Sidebar />
        </div>
        {/* Main Content */}
        <div className="col-12 col-lg-10">
          <div className="container">
            <Header />
            <div className="px-3 px-lg-4 my-3">
              <HotelsTabs />
              <Container fluid className="p-0">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="mb-1" style={{ fontWeight: 600, color: "#2c3e50" }}>
                <Hotel size={32} className="me-2" style={{ color: "#1B78CE" }} />
                Hotel Availability Manager
              </h2>
              <p className="text-muted mb-0">Manage hotels, rooms, pricing, and availability</p>
            </div>
            <Button 
              style={{ backgroundColor: "#1B78CE", border: "none" }}
              onClick={() => setShowAddModal(true)}
            >
              <Plus size={20} className="me-2" />
              Add New Hotel
            </Button>
          </div>

          {/* Alert */}
          {alert.show && (
            <Alert variant={alert.type} dismissible onClose={() => setAlert({ show: false, type: "", message: "" })}>
              {alert.type === "success" ? <CheckCircle size={20} className="me-2" /> : <AlertCircle size={20} className="me-2" />}
              {alert.message}
            </Alert>
          )}

          {/* Statistics Cards */}
          <Row className="mb-4">
            <Col md={3}>
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <div className="p-3 rounded" style={{ backgroundColor: "#e3f2fd" }}>
                      <Hotel size={24} style={{ color: "#1976d2" }} />
                    </div>
                    <div className="ms-3">
                      <h6 className="text-muted mb-1">Total Hotels</h6>
                      <h3 className="mb-0">{hotels.length}</h3>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <div className="p-3 rounded" style={{ backgroundColor: "#e8f5e9" }}>
                      <CheckCircle size={24} style={{ color: "#388e3c" }} />
                    </div>
                    <div className="ms-3">
                      <h6 className="text-muted mb-1">Active Hotels</h6>
                      <h3 className="mb-0">{hotels.filter(h => h.is_active).length}</h3>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <div className="p-3 rounded" style={{ backgroundColor: "#fff3e0" }}>
                      <MapPin size={24} style={{ color: "#f57c00" }} />
                    </div>
                    <div className="ms-3">
                      <h6 className="text-muted mb-1">Cities</h6>
                      <h3 className="mb-0">{cities.length}</h3>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <div className="p-3 rounded" style={{ backgroundColor: "#fce4ec" }}>
                      <XCircle size={24} style={{ color: "#c2185b" }} />
                    </div>
                    <div className="ms-3">
                      <h6 className="text-muted mb-1">Inactive</h6>
                      <h3 className="mb-0">{hotels.filter(h => !h.is_active).length}</h3>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Filters */}
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body>
              <Row className="align-items-center">
                <Col md={6}>
                  <div className="position-relative">
                    <Search size={20} className="position-absolute" style={{ left: "12px", top: "12px", color: "#6c757d" }} />
                    <Form.Control
                      type="text"
                      placeholder="Search hotels by name or address..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </Col>
                <Col md={4}>
                  <Form.Select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                    <option value="">All Cities</option>
                    {cities.map(city => (
                      <option key={city.id} value={city.id}>{city.name}</option>
                    ))}
                  </Form.Select>
                </Col>
                <Col md={2}>
                  <Button 
                    variant="outline-secondary" 
                    className="w-100"
                    onClick={() => { setSearchTerm(""); setSelectedCity(""); }}
                  >
                    <Filter size={18} className="me-2" />
                    Clear
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Hotels List */}
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white py-3">
              <h5 className="mb-0">Hotels List ({filteredHotels.length})</h5>
            </Card.Header>
            <Card.Body className="p-0">
              <div style={{ overflowX: "auto" }}>
                <Table hover responsive>
                  <thead style={{ backgroundColor: "#f8f9fa" }}>
                    <tr>
                      <th style={{ minWidth: "200px" }}>Hotel Name</th>
                      <th style={{ minWidth: "120px" }}>City</th>
                      <th style={{ minWidth: "200px" }}>Address</th>
                      <th style={{ minWidth: "100px" }}>Category</th>
                      <th style={{ minWidth: "100px" }}>Distance</th>
                      <th style={{ minWidth: "120px" }}>Contact</th>
                      <th style={{ minWidth: "100px" }}>Status</th>
                      <th style={{ minWidth: "150px" }}>Availability</th>
                      <th style={{ minWidth: "150px", textAlign: "center" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="9" className="text-center py-4">
                          <Spinner animation="border" variant="primary" />
                        </td>
                      </tr>
                    ) : filteredHotels.length === 0 ? (
                      <tr>
                        <td colSpan="9" className="text-center py-4">
                          <AlertCircle size={48} className="text-muted mb-3" />
                          <p className="text-muted">No hotels found</p>
                        </td>
                      </tr>
                    ) : (
                      filteredHotels.map(hotel => (
                        <tr key={hotel.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <Hotel size={20} className="me-2 text-primary" />
                              <strong>{hotel.name}</strong>
                            </div>
                          </td>
                          <td>
                            <MapPin size={16} className="me-1" />
                            {getCityName(hotel.city)}
                          </td>
                          <td>{hotel.address}</td>
                          <td>{getCategoryBadge(hotel.category)}</td>
                          <td>{hotel.distance || "N/A"}</td>
                          <td>
                            {hotel.contact_number ? (
                              <span>
                                <Phone size={14} className="me-1" />
                                {hotel.contact_number}
                              </span>
                            ) : "N/A"}
                          </td>
                          <td>
                            {hotel.is_active ? (
                              <Badge bg="success">
                                <CheckCircle size={14} className="me-1" />
                                Active
                              </Badge>
                            ) : (
                              <Badge bg="danger">
                                <XCircle size={14} className="me-1" />
                                Inactive
                              </Badge>
                            )}
                          </td>
                          <td>
                            {hotel.available_start_date && hotel.available_end_date ? (
                              <small>
                                <Calendar size={14} className="me-1" />
                                {new Date(hotel.available_start_date).toLocaleDateString()} - {new Date(hotel.available_end_date).toLocaleDateString()}
                              </small>
                            ) : (
                              <Badge bg="secondary">Not Set</Badge>
                            )}
                          </td>
                          <td>
                            <div className="d-flex gap-2 justify-content-center flex-wrap">
                              <Button 
                                size="sm" 
                                variant="outline-success"
                                onClick={() => openAvailabilityModal(hotel)}
                                title="View Availability"
                              >
                                <BedDouble size={16} />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline-primary"
                                onClick={() => {
                                  setSelectedHotel(hotel);
                                  setShowViewModal(true);
                                }}
                                title="View Details"
                              >
                                <Eye size={16} />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline-info"
                                onClick={() => openEditModal(hotel)}
                                title="Edit Hotel"
                              >
                                <Edit2 size={16} />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline-danger"
                                onClick={() => {
                                  setSelectedHotel(hotel);
                                  setShowDeleteModal(true);
                                }}
                                title="Delete Hotel"
                              >
                                <Trash2 size={16} />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
              </Container>

              {/* Add Hotel Modal */}
              <Modal show={showAddModal} onHide={() => setShowAddModal(false)} size="lg" centered>
          <Modal.Header closeButton>
            <Modal.Title>
              <Plus size={24} className="me-2" />
              Add New Hotel
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>City <span className="text-danger">*</span></Form.Label>
                    <Form.Select
                      value={hotelForm.city}
                      onChange={(e) => setHotelForm({ ...hotelForm, city: e.target.value })}
                    >
                      <option value="">Select City</option>
                      <option value="">madinah</option>
                      {cities.map(city => (
                        <option key={city.id} value={city.id}>{city.name}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Hotel Name <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      type="text"
                      value={hotelForm.name}
                      onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })}
                      placeholder="Enter hotel name"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Address <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  value={hotelForm.address}
                  onChange={(e) => setHotelForm({ ...hotelForm, address: e.target.value })}
                  placeholder="Enter full address"
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Category</Form.Label>
                    <Form.Select
                      value={hotelForm.category}
                      onChange={(e) => setHotelForm({ ...hotelForm, category: e.target.value })}
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Distance from Haram</Form.Label>
                    <Form.Control
                      type="text"
                      value={hotelForm.distance}
                      onChange={(e) => setHotelForm({ ...hotelForm, distance: e.target.value })}
                      placeholder="e.g., 500m"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Contact Number</Form.Label>
                    <Form.Control
                      type="tel"
                      value={hotelForm.contact_number}
                      onChange={(e) => setHotelForm({ ...hotelForm, contact_number: e.target.value })}
                      placeholder="+92 XXX XXXXXXX"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Google Location Link</Form.Label>
                    <Form.Control
                      type="url"
                      value={hotelForm.google_location}
                      onChange={(e) => setHotelForm({ ...hotelForm, google_location: e.target.value })}
                      placeholder="https://maps.google.com/..."
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Available From</Form.Label>
                    <Form.Control
                      type="date"
                      value={hotelForm.available_start_date}
                      onChange={(e) => setHotelForm({ ...hotelForm, available_start_date: e.target.value })}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Available Until</Form.Label>
                    <Form.Control
                      type="date"
                      value={hotelForm.available_end_date}
                      onChange={(e) => setHotelForm({ ...hotelForm, available_end_date: e.target.value })}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="Active (Available for booking)"
                  checked={hotelForm.is_active}
                  onChange={(e) => setHotelForm({ ...hotelForm, is_active: e.target.checked })}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>
              <X size={18} className="me-1" />
              Cancel
            </Button>
            <Button 
              style={{ backgroundColor: "#1B78CE", border: "none" }}
              onClick={handleAddHotel}
              disabled={!hotelForm.city || !hotelForm.name || !hotelForm.address}
            >
              <Save size={18} className="me-1" />
              Save Hotel
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Edit Hotel Modal - Similar structure to Add Modal */}
        <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg" centered>
          <Modal.Header closeButton>
            <Modal.Title>
              <Edit2 size={24} className="me-2" />
              Edit Hotel
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>City <span className="text-danger">*</span></Form.Label>
                    <Form.Select
                      value={hotelForm.city}
                      onChange={(e) => setHotelForm({ ...hotelForm, city: e.target.value })}
                    >
                      <option value="">Select City</option>
                      {cities.map(city => (
                        <option key={city.id} value={city.id}>{city.name}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Hotel Name <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      type="text"
                      value={hotelForm.name}
                      onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Address <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  value={hotelForm.address}
                  onChange={(e) => setHotelForm({ ...hotelForm, address: e.target.value })}
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Category</Form.Label>
                    <Form.Select
                      value={hotelForm.category}
                      onChange={(e) => setHotelForm({ ...hotelForm, category: e.target.value })}
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Distance from Haram</Form.Label>
                    <Form.Control
                      type="text"
                      value={hotelForm.distance}
                      onChange={(e) => setHotelForm({ ...hotelForm, distance: e.target.value })}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Contact Number</Form.Label>
                    <Form.Control
                      type="tel"
                      value={hotelForm.contact_number}
                      onChange={(e) => setHotelForm({ ...hotelForm, contact_number: e.target.value })}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Google Location Link</Form.Label>
                    <Form.Control
                      type="url"
                      value={hotelForm.google_location}
                      onChange={(e) => setHotelForm({ ...hotelForm, google_location: e.target.value })}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Available From</Form.Label>
                    <Form.Control
                      type="date"
                      value={hotelForm.available_start_date}
                      onChange={(e) => setHotelForm({ ...hotelForm, available_start_date: e.target.value })}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Available Until</Form.Label>
                    <Form.Control
                      type="date"
                      value={hotelForm.available_end_date}
                      onChange={(e) => setHotelForm({ ...hotelForm, available_end_date: e.target.value })}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="Active (Available for booking)"
                  checked={hotelForm.is_active}
                  onChange={(e) => setHotelForm({ ...hotelForm, is_active: e.target.checked })}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEditModal(false)}>
              <X size={18} className="me-1" />
              Cancel
            </Button>
            <Button 
              style={{ backgroundColor: "#1B78CE", border: "none" }}
              onClick={handleEditHotel}
            >
              <Save size={18} className="me-1" />
              Update Hotel
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>
              <AlertCircle size={24} className="me-2 text-danger" />
              Confirm Delete
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Are you sure you want to delete <strong>{selectedHotel?.name}</strong>?</p>
            <Alert variant="warning" className="mb-0">
              <AlertCircle size={18} className="me-2" />
              This action cannot be undone. All associated rooms and bookings will also be affected.
            </Alert>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDeleteHotel}>
              <Trash2 size={18} className="me-1" />
              Delete Hotel
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Hotel Availability Modal with Floor Maps */}
        <Modal show={showAvailabilityModal} onHide={() => setShowAvailabilityModal(false)} size="xl" centered>
          <Modal.Header closeButton>
            <Modal.Title>
              <BedDouble size={24} className="me-2" />
              Hotel Availability - {selectedHotel?.name}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ maxHeight: "70vh", overflowY: "auto" }}>
            {/* Date Range Selector */}
            <Row className="mb-4">
              <Col md={5}>
                <Form.Group>
                  <Form.Label>From Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={dateRange.date_from}
                    onChange={(e) => setDateRange({ ...dateRange, date_from: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={5}>
                <Form.Group>
                  <Form.Label>To Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={dateRange.date_to}
                    onChange={(e) => setDateRange({ ...dateRange, date_to: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={2} className="d-flex align-items-end">
                <Button 
                  variant="primary" 
                  className="w-100"
                  onClick={() => fetchHotelAvailability(selectedHotel.id)}
                >
                  <Search size={18} className="me-1" />
                  Search
                </Button>
              </Col>
            </Row>

            {availabilityLoading ? (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3 text-muted">Loading availability data...</p>
              </div>
            ) : hotelAvailability ? (
              <>
                {/* Summary Statistics */}
                <Row className="mb-4">
                  <Col md={3}>
                    <Card className="border-0 shadow-sm text-center">
                      <Card.Body>
                        <h6 className="text-muted">Total Rooms</h6>
                        <h3 className="mb-0 text-primary">{hotelAvailability.total_rooms}</h3>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={3}>
                    <Card className="border-0 shadow-sm text-center">
                      <Card.Body>
                        <h6 className="text-muted">Available Rooms</h6>
                        <h3 className="mb-0 text-success">{hotelAvailability.available_rooms}</h3>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={3}>
                    <Card className="border-0 shadow-sm text-center">
                      <Card.Body>
                        <h6 className="text-muted">Available Beds</h6>
                        <h3 className="mb-0 text-info">{hotelAvailability.available_beds}</h3>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={3}>
                    <Card className="border-0 shadow-sm text-center">
                      <Card.Body>
                        <h6 className="text-muted">Occupied Rooms</h6>
                        <h3 className="mb-0 text-danger">{hotelAvailability.occupied_rooms}</h3>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                {/* Room Type Summary */}
                <Card className="border-0 shadow-sm mb-4">
                  <Card.Header className="bg-light">
                    <h6 className="mb-0">Room Type Breakdown</h6>
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      {hotelAvailability['total_double-rooms'] && (
                        <Col md={3} className="mb-3">
                          <div className="p-3 rounded" style={{ backgroundColor: "#e3f2fd" }}>
                            <strong>Double Rooms</strong>
                            <div className="mt-2">
                              <Badge bg="secondary" className="me-2">Total: {hotelAvailability['total_double-rooms']}</Badge>
                              <Badge bg="success">Available: {hotelAvailability['available_double-rooms']}</Badge>
                            </div>
                          </div>
                        </Col>
                      )}
                      {hotelAvailability['total_Triple-rooms'] && (
                        <Col md={3} className="mb-3">
                          <div className="p-3 rounded" style={{ backgroundColor: "#e8f5e9" }}>
                            <strong>Triple Rooms</strong>
                            <div className="mt-2">
                              <Badge bg="secondary" className="me-2">Total: {hotelAvailability['total_Triple-rooms']}</Badge>
                              <Badge bg="success">Available: {hotelAvailability['available_Triple-rooms']}</Badge>
                            </div>
                          </div>
                        </Col>
                      )}
                      {hotelAvailability['total_quad-rooms'] && (
                        <Col md={3} className="mb-3">
                          <div className="p-3 rounded" style={{ backgroundColor: "#fff3e0" }}>
                            <strong>Quad Rooms</strong>
                            <div className="mt-2">
                              <Badge bg="secondary" className="me-2">Total: {hotelAvailability['total_quad-rooms']}</Badge>
                              <Badge bg="success">Available: {hotelAvailability['available_quad-rooms']}</Badge>
                            </div>
                          </div>
                        </Col>
                      )}
                      {hotelAvailability['total_quint-rooms'] && (
                        <Col md={3} className="mb-3">
                          <div className="p-3 rounded" style={{ backgroundColor: "#fce4ec" }}>
                            <strong>Quint Rooms</strong>
                            <div className="mt-2">
                              <Badge bg="secondary" className="me-2">Total: {hotelAvailability['total_quint-rooms']}</Badge>
                              <Badge bg="success">Available: {hotelAvailability['available_quint-rooms']}</Badge>
                            </div>
                          </div>
                        </Col>
                      )}
                      {hotelAvailability['available_sharing-beds'] && (
                        <Col md={3} className="mb-3">
                          <div className="p-3 rounded" style={{ backgroundColor: "#f3e5f5" }}>
                            <strong>Sharing Beds</strong>
                            <div className="mt-2">
                              <Badge bg="success">Available: {hotelAvailability['available_sharing-beds']}</Badge>
                            </div>
                          </div>
                        </Col>
                      )}
                    </Row>
                  </Card.Body>
                </Card>

                {/* Floor-wise Room Details */}
                {hotelAvailability.floors && hotelAvailability.floors.length > 0 ? (
                  <Tabs defaultActiveKey="floor-0" className="mb-3">
                    {hotelAvailability.floors.map((floor, index) => (
                      <Tab 
                        eventKey={`floor-${index}`} 
                        title={`Floor ${floor.floor_no}`}
                        key={index}
                      >
                        <Card className="border-0 shadow-sm">
                          {floor.floor_map_url && (
                            <Card.Header className="bg-light">
                              <div className="d-flex justify-content-between align-items-center">
                                <h6 className="mb-0">Floor {floor.floor_no} Layout</h6>
                                <a 
                                  href={floor.floor_map_url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="btn btn-sm btn-outline-primary"
                                >
                                  View Full Map
                                </a>
                              </div>
                              {floor.floor_map_url && (
                                <div className="mt-3">
                                  <img 
                                    src={floor.floor_map_url} 
                                    alt={`Floor ${floor.floor_no} Map`}
                                    style={{ width: "100%", maxHeight: "300px", objectFit: "contain" }}
                                    className="rounded"
                                  />
                                </div>
                              )}
                            </Card.Header>
                          )}
                          <Card.Body>
                            <h6 className="mb-3">Rooms on Floor {floor.floor_no}</h6>
                            <div style={{ overflowX: "auto" }}>
                              <Table hover bordered responsive>
                                <thead style={{ backgroundColor: "#f8f9fa" }}>
                                  <tr>
                                    <th>Room No</th>
                                    <th>Type</th>
                                    <th>Capacity</th>
                                    <th>Available Beds</th>
                                    <th>Status</th>
                                    <th>Guest Names</th>
                                    <th>Check-in</th>
                                    <th>Check-out</th>
                                    <th>Booking ID</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {floor.rooms.map((room) => (
                                    <tr key={room.room_id}>
                                      <td><strong>{room.room_no}</strong></td>
                                      <td>
                                        <Badge bg="info">{room.room_type}</Badge>
                                      </td>
                                      <td>
                                        <Users size={16} className="me-1" />
                                        {room.capacity}
                                      </td>
                                      <td>
                                        <BedDouble size={16} className="me-1" />
                                        {room.available_beds}
                                      </td>
                                      <td>{getRoomStatusBadge(room.status)}</td>
                                      <td>
                                        {room.guest_names && room.guest_names.length > 0 ? (
                                          <ul className="mb-0 ps-3">
                                            {room.guest_names.map((name, idx) => (
                                              <li key={idx}>{name}</li>
                                            ))}
                                          </ul>
                                        ) : (
                                          <span className="text-muted">-</span>
                                        )}
                                      </td>
                                      <td>
                                        {room.checkin_date ? (
                                          <small>
                                            <Calendar size={14} className="me-1" />
                                            {new Date(room.checkin_date).toLocaleDateString()}
                                          </small>
                                        ) : (
                                          <span className="text-muted">-</span>
                                        )}
                                      </td>
                                      <td>
                                        {room.checkout_date ? (
                                          <small>
                                            <Calendar size={14} className="me-1" />
                                            {new Date(room.checkout_date).toLocaleDateString()}
                                          </small>
                                        ) : (
                                          <span className="text-muted">-</span>
                                        )}
                                      </td>
                                      <td>
                                        {room.current_booking_id ? (
                                          <Badge bg="secondary">#{room.current_booking_id}</Badge>
                                        ) : (
                                          <span className="text-muted">-</span>
                                        )}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </Table>
                            </div>
                          </Card.Body>
                        </Card>
                      </Tab>
                    ))}
                  </Tabs>
                ) : (
                  <Alert variant="info">
                    <AlertCircle size={20} className="me-2" />
                    No floor or room data available for the selected date range.
                  </Alert>
                )}
              </>
            ) : (
              <Alert variant="info">
                <AlertCircle size={20} className="me-2" />
                Select a date range and click Search to view availability.
              </Alert>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAvailabilityModal(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>

        {/* View Hotel Details Modal */}
        <Modal show={showViewModal} onHide={() => setShowViewModal(false)} size="xl" centered>
          <Modal.Header closeButton>
            <Modal.Title>
              <Eye size={24} className="me-2" />
              Hotel Details - {selectedHotel?.name}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedHotel && (
              <Tabs defaultActiveKey="details" className="mb-3">
                <Tab eventKey="details" title="Hotel Details">
                  <div className="mt-3">
                    <Row className="mb-3">
                      <Col md={6}>
                        <strong>Hotel Name:</strong>
                        <p>{selectedHotel.name}</p>
                      </Col>
                      <Col md={6}>
                        <strong>City:</strong>
                        <p>{getCityName(selectedHotel.city)}</p>
                      </Col>
                    </Row>
                    <Row className="mb-3">
                      <Col md={12}>
                        <strong>Address:</strong>
                        <p>{selectedHotel.address}</p>
                      </Col>
                    </Row>
                    <Row className="mb-3">
                      <Col md={6}>
                        <strong>Category:</strong>
                        <p>{getCategoryBadge(selectedHotel.category)}</p>
                      </Col>
                      <Col md={6}>
                        <strong>Distance:</strong>
                        <p>{selectedHotel.distance || "N/A"}</p>
                      </Col>
                    </Row>
                    <Row className="mb-3">
                      <Col md={6}>
                        <strong>Contact:</strong>
                        <p>{selectedHotel.contact_number || "N/A"}</p>
                      </Col>
                      <Col md={6}>
                        <strong>Status:</strong>
                        <p>
                          {selectedHotel.is_active ? (
                            <Badge bg="success">Active</Badge>
                          ) : (
                            <Badge bg="danger">Inactive</Badge>
                          )}
                        </p>
                      </Col>
                    </Row>
                    {selectedHotel.available_start_date && (
                      <Row className="mb-3">
                        <Col md={12}>
                          <strong>Availability:</strong>
                          <p>
                            {new Date(selectedHotel.available_start_date).toLocaleDateString()} - {new Date(selectedHotel.available_end_date).toLocaleDateString()}
                          </p>
                        </Col>
                      </Row>
                    )}
                    {selectedHotel.google_location && (
                      <Row className="mb-3">
                        <Col md={12}>
                          <strong>Location:</strong>
                          <p>
                            <a href={selectedHotel.google_location} target="_blank" rel="noopener noreferrer">
                              View on Google Maps
                            </a>
                          </p>
                        </Col>
                      </Row>
                    )}
                  </div>
                </Tab>
                <Tab eventKey="roommap" title="Room & Bed Map">
                  <div className="mt-3">
                    <RoomMapManager hotelId={selectedHotel.id} onSaved={() => setShowViewModal(false)} />
                  </div>
                </Tab>
              </Tabs>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowViewModal(false)}>
              Close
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

export default HotelAvailabilityManager;
