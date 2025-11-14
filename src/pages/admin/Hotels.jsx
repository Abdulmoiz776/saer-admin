import React, { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import HotelsTabs from "../../components/HotelsTabs";
import { Search } from "lucide-react";
import { Gear } from "react-bootstrap-icons";
import { Link } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import AdminFooter from "../../components/AdminFooter";
import axios from "axios";

const HotelRowSkeleton = () => {
  return (
    <tr>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "100%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "80%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "100%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "90%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "80%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "70%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "70%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "70%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "70%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "70%", borderRadius: "4px" }}></div>
      </td>
      <td>
        <div className="shimmer" style={{ height: "20px", width: "70%", borderRadius: "4px" }}></div>
      </td>
    </tr>
  );
};

const Hotels = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalRecords, setTotalRecords] = useState(0);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [cityMapping, setCityMapping] = useState({});
  const [cities, setCities] = useState([]);

  const orgData = JSON.parse(localStorage.getItem("selectedOrganization"));
  const organizationId = orgData?.id;
  const token = localStorage.getItem("accessToken");

  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";

    const date = new Date(dateString + "T00:00:00Z");

    const day = date.getUTCDate();
    const month = date.toLocaleString("en-US", {
      month: "long",
      timeZone: "UTC",
    });
    const year = date.getUTCFullYear();

    return `${day} ${month} ${year}`;
  };

  const fetchHotels = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`http://127.0.0.1:8000/api/hotels/`, {
        params: { organization: organizationId },
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setHotels(response.data);
      setTotalRecords(response.data.length);

      // Also fetch city data to map IDs to names
      await fetchCities(token);
    } catch (error) {
      setError("Failed to fetch hotel data. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCities = async (token) => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/cities/`,
        {
          params: { organization: organizationId },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

      // Create a mapping of city IDs to names
      const mapping = {};
      const cityList = [];
      
      response.data.forEach(city => {
        mapping[city.id] = city.name.toLowerCase();
        cityList.push({
          id: city.id,
          name: city.name,
          normalizedName: city.name.toLowerCase()
        });
      });

      setCityMapping(mapping);
      setCities(cityList);
    } catch (error) {
      console.error("Failed to fetch cities:", error);
    }
  };

  // Delete hotel
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("accessToken");

      await axios.delete(`http://127.0.0.1:8000/api/hotels/${id}/`, {
        params: { organization: organizationId },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Refresh data after deletion
      await fetchHotels();
    } catch (err) {
      console.error("Delete error:", err);
      setError("Failed to delete hotel.");
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handlePageChange = (page) => setCurrentPage(page);

  const filteredHotels = hotels.filter(
    (hotel) =>
      hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hotel.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Derive makkah and madinah hotels from the filtered results
  const makkahHotels = filteredHotels.filter(hotel => {
    const cityName = cityMapping[hotel.city] || "";
    return ["makkah", "mecca"].includes(cityName);
  });

  const madinahHotels = filteredHotels.filter(hotel => {
    const cityName = cityMapping[hotel.city] || "";
    return ["madina", "madinah", "medina", "medinah"].includes(cityName);
  });

  // Get all other cities (excluding Makkah and Madinah)
  const otherCitiesHotels = filteredHotels.filter(hotel => {
    const cityName = cityMapping[hotel.city] || "";
    return !["makkah", "mecca", "madina", "madinah", "medina", "medinah"].includes(cityName);
  });

  // Group hotels by city for other cities
  const hotelsByCity = {};
  otherCitiesHotels.forEach(hotel => {
    const cityId = hotel.city;
    if (!hotelsByCity[cityId]) {
      hotelsByCity[cityId] = [];
    }
    hotelsByCity[cityId].push(hotel);
  });

  // Update pagination to use filteredHotels
  const totalPages = Math.ceil(filteredHotels.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedHotels = filteredHotels.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const renderPaginationItems = () => {
    const items = [];
    items.push(
      <li
        key="prev"
        className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
      >
        <button
          className="page-link"
          onClick={() => handlePageChange(currentPage - 1)}
        >
          Previous
        </button>
      </li>
    );
    for (let page = 1; page <= totalPages; page++) {
      items.push(
        <li
          key={page}
          className={`page-item ${currentPage === page ? "active" : ""}`}
        >
          <button className="page-link" onClick={() => handlePageChange(page)}>
            {page}
          </button>
        </li>
      );
    }
    items.push(
      <li
        key="next"
        className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
      >
        <button
          className="page-link"
          onClick={() => handlePageChange(currentPage + 1)}
        >
          Next
        </button>
      </li>
    );
    return items;
  };

  // Create a new file HotelRowSkeleton.js for this component
  const renderSkeletonRows = () => {
    return Array.from({ length: itemsPerPage }).map((_, index) => (
      <HotelRowSkeleton key={index} />
    ));
  };

  const getPricesByRoomType = (prices, startDate, endDate) => {
    if (!prices || prices.length === 0) return {};

    const priceMap = {
      'Only-Room': null,
      'Sharing': null,
      'Double Bed': null,
      'Triple Bed': null,
      'Quad Bed': null,
      'Quint Bed': null
    };

    prices.forEach(price => {
      if (price.room_type in priceMap &&
        price.start_date === startDate &&
        price.end_date === endDate) {
        priceMap[price.room_type] = price;
      }
    });

    return priceMap;
  };

  // Modified renderHotelTable function to handle date ranges with oldest first
  const renderHotelTable = (title, data) => (
    <div className="mb-5">
      <h4 className="text-center fw-bold">{title} Hotels</h4>
      <div className="bg-white rounded shadow-sm">
        <div className="table-responsive">
          <table className="table  mb-0">
            <thead className="table-light">
              <tr>
                <th>Hotel Name</th>
                <th>Category</th>
                <th>Address</th>
                <th>Available</th>
                <th>Price Dates</th>
                <th>Only Room</th>
                <th>Sharing</th>
                <th>Double</th>
                <th>Triple</th>
                <th>Quad</th>
                <th>Quint</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody className="small">
              {loading ? (
                <>
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <HotelRowSkeleton key={idx} />
                  ))}
                </>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan="12" className="text-center">
                    No hotels found
                  </td>
                </tr>
              ) : (
                data.flatMap((hotel) => {
                  const priceGroups = getAllPriceObjects(hotel.prices);

                  // Sort price groups with oldest dates first
                  const sortedGroups = [...priceGroups].sort((a, b) =>
                    new Date(a[0].start_date) - new Date(b[0].start_date)
                  );

                  return sortedGroups.map((group, groupIndex) => {
                    const isOldestGroup = groupIndex === 0;
                    const startDate = group[0]?.start_date;
                    const endDate = group[0]?.end_date;
                    const pricesByType = getPricesByRoomType(hotel.prices, startDate, endDate);

                    return (
                      <tr key={`${hotel.id}-${groupIndex}`}>
                        {groupIndex === 0 ? (
                          <>
                            <td rowSpan={sortedGroups.length}>
                              <strong>{hotel.name}</strong>
                              <br />
                              <small className="text-muted">{hotel.distance}M</small>
                            </td>
                            <td rowSpan={sortedGroups.length}>{hotel.category}</td>
                            <td rowSpan={sortedGroups.length} style={{ color: "#1B78CE" }}>
                              {hotel.address}
                            </td>
                            <td rowSpan={sortedGroups.length}>
                              {formatDate(hotel.available_start_date)} -{" "}
                              {formatDate(hotel.available_end_date)}
                            </td>
                          </>
                        ) : null}

                        <td className={`small ${!isOldestGroup ? "text-danger " : ""}`}>
                          {formatDate(startDate)} - {formatDate(endDate)}
                        </td>
                        <td className={!isOldestGroup ? "text-danger " : ""}>
                          {pricesByType['Only-Room'] ? `SAR ${pricesByType['Only-Room'].price}` : 'N/A'}
                        </td>

                        <td className={!isOldestGroup ? "text-danger " : ""}>
                          {pricesByType['Sharing'] ? `SAR ${pricesByType['Sharing'].price}` : 'N/A'}
                        </td>
                        <td className={!isOldestGroup ? "text-danger " : ""}>
                          {pricesByType['Double Bed'] ? `SAR ${pricesByType['Double Bed'].price}` : 'N/A'}
                        </td>
                        <td className={!isOldestGroup ? "text-danger " : ""}>
                          {pricesByType['Triple Bed'] ? `SAR ${pricesByType['Triple Bed'].price}` : 'N/A'}
                        </td>
                        <td className={!isOldestGroup ? "text-danger " : ""}>
                          {pricesByType['Quad Bed'] ? `SAR ${pricesByType['Quad Bed'].price}` : 'N/A'}
                        </td>
                        <td className={!isOldestGroup ? "text-danger " : ""}>
                          {pricesByType['Quint Bed'] ? `SAR ${pricesByType['Quint Bed'].price}` : 'N/A'}
                        </td>


                        {groupIndex === 0 ? (
                          <td rowSpan={sortedGroups.length}>
                            <Dropdown>
                              <Dropdown.Toggle
                                variant="link"
                                className="text-decoration-none p-0"
                              >
                                <Gear size={18} />
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                <Dropdown.Item
                                  as={Link}
                                  to={`/hotels/EditDetails/${hotel.id}`}
                                >
                                  Edit Hotel Details
                                </Dropdown.Item>
                                <Dropdown.Item
                                  as={Link}
                                  to={`/hotels/EditPrices/${hotel.id}`}
                                >
                                  Edit Hotel Price
                                </Dropdown.Item>
                                <Dropdown.Item
                                  className="text-danger"
                                  onClick={() => handleDelete(hotel.id)}
                                >
                                  Delete
                                </Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        ) : null}
                      </tr>
                    );
                  });
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Helper function to group prices by date ranges (oldest first)
  const getAllPriceObjects = (prices) => {
    if (!prices || prices.length === 0) return [];

    // Group prices by their date ranges
    const groupedByDate = prices.reduce((acc, price) => {
      const dateKey = `${price.start_date}-${price.end_date}`;
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(price);
      return acc;
    }, {});

    // Convert to array of grouped prices sorted by date (oldest first)
    return Object.values(groupedByDate).sort((a, b) =>
      new Date(a[0].start_date) - new Date(b[0].start_date)
    );
  };

  // Function to get city name from ID
  const getCityName = (cityId) => {
    const city = cities.find(c => c.id === cityId);
    return city ? city.name : `City (ID: ${cityId})`;
  };

  return (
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
              {/* Navigation Tabs */}
              <div className="row ">
                {/* Header Controls */}
                <div className="row mb-4 align-items-center justify-content-end">
                  <div className="col-lg-9 col-md-8 d-flex align-items-center flex-wrap gap-2 justify-content-md-end">
                    {/* Search Bar */}
                    <div className="input-group" style={{ maxWidth: "300px" }}>
                      <span className="input-group-text">
                        <Search />
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search name, address, etc"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>

                    {/* Buttons */}
                    <Link
                      to="/hotels/add-hotels"
                      className="btn text-white"
                      style={{ background: "#1B78CE" }}
                    >
                      Add Hotels
                    </Link>
                    <button
                      className="btn text-white"
                      style={{ background: "#1B78CE" }}
                    >
                      Export
                    </button>
                  </div>
                </div>

                {/* Error message for delete */}
                {deleteError && (
                  <div className="alert alert-danger mb-3">{deleteError}</div>
                )}

                {/* Table */}

                {renderHotelTable("Makkah", makkahHotels)}
                {renderHotelTable("Madinah", madinahHotels)}
                
                {/* Other Cities */}
                {Object.keys(hotelsByCity).map(cityId => (
                  <div key={cityId} className="mb-5">
                    <h4 className="text-center fw-bold">{getCityName(parseInt(cityId))} Hotels</h4>
                    <div className="bg-white rounded shadow-sm">
                      <div className="table-responsive">
                        <table className="table mb-0">
                          <thead className="table-light">
                            <tr>
                              <th>Hotel Name</th>
                              <th>Category</th>
                              <th>Address</th>
                              <th>Available</th>
                              <th>Price Dates</th>
                              <th>Only Room</th>
                              <th>Sharing</th>
                              <th>Double</th>
                              <th>Triple</th>
                              <th>Quad</th>
                              <th>Quint</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody className="small">
                            {hotelsByCity[cityId].map((hotel) => {
                              const priceGroups = getAllPriceObjects(hotel.prices);
                              const sortedGroups = [...priceGroups].sort((a, b) =>
                                new Date(a[0].start_date) - new Date(b[0].start_date)
                              );

                              return sortedGroups.map((group, groupIndex) => {
                                const isOldestGroup = groupIndex === 0;
                                const startDate = group[0]?.start_date;
                                const endDate = group[0]?.end_date;
                                const pricesByType = getPricesByRoomType(hotel.prices, startDate, endDate);

                                return (
                                  <tr key={`${hotel.id}-${groupIndex}`}>
                                    {groupIndex === 0 ? (
                                      <>
                                        <td rowSpan={sortedGroups.length}>
                                          <strong>{hotel.name}</strong>
                                          <br />
                                          <small className="text-muted">{hotel.distance}M</small>
                                        </td>
                                        <td rowSpan={sortedGroups.length}>{hotel.category}</td>
                                        <td rowSpan={sortedGroups.length} style={{ color: "#1B78CE" }}>
                                          {hotel.address}
                                        </td>
                                        <td rowSpan={sortedGroups.length}>
                                          {formatDate(hotel.available_start_date)} -{" "}
                                          {formatDate(hotel.available_end_date)}
                                        </td>
                                      </>
                                    ) : null}

                                    <td className={`small ${!isOldestGroup ? "text-danger " : ""}`}>
                                      {formatDate(startDate)} - {formatDate(endDate)}
                                    </td>
                                    <td className={!isOldestGroup ? "text-danger " : ""}>
                                      {pricesByType['Only-Room'] ? `SAR ${pricesByType['Only-Room'].price}` : 'N/A'}
                                    </td>

                                    <td className={!isOldestGroup ? "text-danger " : ""}>
                                      {pricesByType['Sharing'] ? `SAR ${pricesByType['Sharing'].price}` : 'N/A'}
                                    </td>
                                    <td className={!isOldestGroup ? "text-danger " : ""}>
                                      {pricesByType['Double Bed'] ? `SAR ${pricesByType['Double Bed'].price}` : 'N/A'}
                                    </td>
                                    <td className={!isOldestGroup ? "text-danger " : ""}>
                                      {pricesByType['Triple Bed'] ? `SAR ${pricesByType['Triple Bed'].price}` : 'N/A'}
                                    </td>
                                    <td className={!isOldestGroup ? "text-danger " : ""}>
                                      {pricesByType['Quad Bed'] ? `SAR ${pricesByType['Quad Bed'].price}` : 'N/A'}
                                    </td>
                                    <td className={!isOldestGroup ? "text-danger " : ""}>
                                      {pricesByType['Quint Bed'] ? `SAR ${pricesByType['Quint Bed'].price}` : 'N/A'}
                                    </td>

                                    {groupIndex === 0 ? (
                                      <td rowSpan={sortedGroups.length}>
                                        <Dropdown>
                                          <Dropdown.Toggle
                                            variant="link"
                                            className="text-decoration-none p-0"
                                          >
                                            <Gear size={18} />
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu>
                                            <Dropdown.Item
                                              as={Link}
                                              to={`/hotels/EditDetails/${hotel.id}`}
                                            >
                                              Edit Hotel Details
                                            </Dropdown.Item>
                                            <Dropdown.Item
                                              as={Link}
                                              to={`/hotels/EditPrices/${hotel.id}`}
                                            >
                                              Edit Hotel Price
                                            </Dropdown.Item>
                                            <Dropdown.Item
                                              className="text-danger"
                                              onClick={() => handleDelete(hotel.id)}
                                            >
                                              Delete
                                            </Dropdown.Item>
                                          </Dropdown.Menu>
                                        </Dropdown>
                                      </td>
                                    ) : null}
                                  </tr>
                                );
                              });
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="mt-3">
                  <AdminFooter />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hotels;