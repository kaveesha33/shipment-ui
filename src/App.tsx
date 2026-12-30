import React from 'react';

import {
    BrowserRouter as Router,
    Route,
    Routes
} from 'react-router-dom';

import Header from './components/Header';

import Footer from './components/Footer';

import ListShipmentComponent
    from './components/ListShipmentComponent';

import ShipmentFormComponent
    from './components/ShipmentFormComponent';


const App: React.FC = () => {

    return (

        <Router>

            <Header />


            <div className="container mt-4 mb-5 pb-5">

                <Routes>

                    {/* Home page */}
                    <Route
                        path="/"
                        element={<ListShipmentComponent />}
                    />


                    {/* Add shipment page */}
                    <Route
                        path="/add-shipment"
                        element={<ShipmentFormComponent />}
                    />


                    {/* Update shipment page */}
                    <Route
                        path="/update-shipment/:id"
                        element={<ShipmentFormComponent />}
                    />


                    {/* Invalid route */}
                    <Route
                        path="*"
                        element={
                            <h3 className="text-center text-danger">
                                Page not found
                            </h3>
                        }
                    />

                </Routes>

            </div>


            <Footer />

        </Router>

    );

};

export default App;