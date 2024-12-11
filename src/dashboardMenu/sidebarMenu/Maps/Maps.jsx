import React, { useState } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { Input, Tag, Button } from 'antd';


const containerStyle = {
    width: '100%',
    height: '80vh',
    float: 'left',
};

const sidebarStyle = {
    width: '20%',
    height: '80vh',
    backgroundColor: '#f4f4f4',
    padding: '10px',
    float: 'right',
};

const initialCenter = {
    lat: 37.7749,
    lng: -122.4194,
};

const stationData = [
    {
        id: 1,
        name: 'Place A',
        status: 'Active',
        lat: 37.7749,
        lng: -122.4194,
        capacity: '7/12',
    },
    {
        id: 2,
        name: 'Place B',
        status: 'Inactive',
        lat: 37.7849,
        lng: -122.4294,
        capacity: '0/14',
    },
    {
        id: 3,
        name: 'Place C',
        status: 'Busy',
        lat: 37.7949,
        lng: -122.4394,
        capacity: '12/12',
    },
    // Add more stations as needed
];

const Maps = () => {
    const [selectedStation, setSelectedStation] = useState(null);
    const [filteredStations, setFilteredStations] = useState(stationData);
    const [searchText, setSearchText] = useState('');

    const handleSearch = (e) => {
        const searchValue = e.target.value.toLowerCase();
        setSearchText(searchValue);
        const filtered = stationData.filter((station) =>
            station.name.toLowerCase().includes(searchValue)
        );
        setFilteredStations(filtered);
    };

    const handleMarkerClick = (station) => {
        setSelectedStation(station);
    };

    return (
        <div className='relative mx-5' style={{ display: 'flex' }}>
            {/* Google Map */}
            <LoadScript googleMapsApiKey="AIzaSyCZ6YIiEkZnGVCQUyFIKsu3RdOJ49GVeLU">
                <GoogleMap
                    mapContainerStyle={containerStyle}
                    center={initialCenter}
                    zoom={15}
                >
                    {filteredStations.map((station) => (
                        <Marker
                            key={station.id}
                            position={{ lat: station.lat, lng: station.lng }}
                            onClick={() => handleMarkerClick(station)}
                        />
                    ))}

                    {/* InfoWindow */}
                    {selectedStation && (
                        <InfoWindow
                            position={{
                                lat: selectedStation.lat,
                                lng: selectedStation.lng,
                            }}
                            onCloseClick={() => setSelectedStation(null)}
                        >
                            <div>
                                <h3>{selectedStation.name}</h3>
                                <p>Status: <Tag color={selectedStation.status === 'Active' ? 'green' : selectedStation.status === 'Inactive' ? 'red' : 'yellow'}>{selectedStation.status}</Tag></p>
                                <p>Capacity: {selectedStation.capacity}</p>
                            </div>
                        </InfoWindow>
                    )}
                </GoogleMap>
            </LoadScript>

            {/* Sidebar with Search and Filters */}
            <div className='absolute lg:top-6 top-14 left-3 w-full flex items-center flex-wrap lg:justify-between lg:gap-5' >
                <div className='flex items-center gap-5'>
                    <select className=" py-1 font-semibold px-2 min-w-36 border-primary border-2 cursor-pointer text-lg md:text-xl bg-[#ecfdf5] text-black rounded w-20 outline-none " name="admins" id="">
                        <option value="All Admins">
                            All Admins
                        </option>
                        <option value="All Admins">
                            All Admins
                        </option>
                        <option value="All Admins">
                            All Admins
                        </option>
                    </select>
                    <select className=" py-1 font-semibold px-2 min-w-24 border-primary border-2 cursor-pointer text-lg md:text-xl bg-[#ecfdf5] text-black rounded w-20 outline-none " name="admins" id="">
                        <option value="All Admins">
                            All
                        </option>
                        <option value="All Admins">
                            All Admins
                        </option>
                        <option value="All Admins">
                            All Admins
                        </option>
                    </select>
                </div>
                <div className="p-5">
                    <Input.Search
                    className='p-2'
                        placeholder="Search User"
                        allowClear
                        onChange={(e) => handleSearch(e.target.value)} // Trigger search
                        style={{ marginBottom: 16, width: 300  }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Maps;
