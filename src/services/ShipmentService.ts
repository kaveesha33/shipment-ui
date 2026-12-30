import axios from 'axios';

import type {
    Shipment,
    ShipmentInput
} from '../types/Shipment';

const API_URL = 'http://localhost:8080/api/shipments';


// GET ALL SHIPMENTS
export const getShipments = async (): Promise<Shipment[]> => {

    const response = await axios.get<Shipment[]>(API_URL);

    return response.data;
};


// GET ONE SHIPMENT BY ID
export const getShipmentById = async (
    id: string
): Promise<Shipment> => {

    const response = await axios.get<Shipment>(
        `${API_URL}/${id}`
    );

    return response.data;
};


// ADD NEW SHIPMENT
export const addShipment = async (
    shipment: ShipmentInput
): Promise<Shipment> => {

    const response = await axios.post<Shipment>(
        API_URL,
        shipment
    );

    return response.data;
};


// UPDATE EXISTING SHIPMENT
export const updateShipment = async (
    id: string,
    shipment: ShipmentInput
): Promise<Shipment> => {

    const response = await axios.put<Shipment>(
        `${API_URL}/${id}`,
        shipment
    );

    return response.data;
};


// DELETE SHIPMENT
export const deleteShipment = async (
    id: string
): Promise<void> => {

    await axios.delete(`${API_URL}/${id}`);

};