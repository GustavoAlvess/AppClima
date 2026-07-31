// App.js
import React, { useState } from 'react';
import { HomeScreen } from './src/screens/Homescreen';
import { DetailScreen } from './src/screens/Detailscreen';

export default function App() {
    const [selectedCity, setSelectedCity] = useState(null);

    if (selectedCity) {
        return <DetailScreen city={selectedCity} onBack={() => setSelectedCity(null)} />;
    }

    return <HomeScreen onSelectCity={(city) => setSelectedCity(city)} />;
}
