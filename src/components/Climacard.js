// src/components/WeatherCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

export const WeatherCard = ({ item, onPress }) => {
    const temp = Math.round(item.weather?.current?.temperature_2m ?? 0);
    const humidity = item.weather?.current?.relative_humidity_2m ?? 0;
    const wind = item.weather?.current?.wind_speed_10m ?? 0;

    return (
        <TouchableOpacity style={styles.cardShadow} onPress={onPress} activeOpacity={0.85}>
            <LinearGradient
                colors={['rgba(45,212,191,0.16)', 'rgba(15,23,42,0.85)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientBorder}>
                <BlurView intensity={40} tint="dark" style={styles.card}>
                    <View style={styles.header}>
                        <View style={styles.locationBadge}>
                            <Ionicons name="location-outline" size={16} color="#2dd4bf" />
                        </View>
                        <Text style={styles.cityName}>{item.name}</Text>
                        <View style={styles.countryPill}>
                            <Text style={styles.country}>
                                {item.country_code || item.country || 'BR'}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.body}>
                        <Text style={styles.temp}>{temp}°</Text>

                        <View style={styles.detailsRow}>
                            <View style={styles.detailPill}>
                                <Ionicons name="water-outline" size={14} color="#5eead4" />
                                <Text style={styles.detailText}>{humidity}%</Text>
                            </View>
                            <View style={styles.detailPill}>
                                <Ionicons name="navigate-outline" size={14} color="#5eead4" />
                                <Text style={styles.detailText}>{wind} km/h</Text>
                            </View>
                        </View>
                    </View>
                </BlurView>
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    cardShadow: {
        borderRadius: 24,
        marginBottom: 14,
        shadowColor: '#2dd4bf',
        shadowOpacity: 0.15,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 6,
    },
    gradientBorder: {
        borderRadius: 24,
        padding: 1,
    },
    card: {
        borderRadius: 23,
        padding: 18,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.10)',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
        gap: 8,
    },
    locationBadge: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(45,212,191,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(45,212,191,0.3)',
    },
    cityName: {
        fontSize: 17,
        fontWeight: '700',
        color: '#f1f5f9',
        flex: 1,
        letterSpacing: 0.2,
    },
    countryPill: {
        backgroundColor: 'rgba(255,255,255,0.06)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    country: {
        color: '#5eead4',
        fontWeight: '600',
        fontSize: 11,
        letterSpacing: 0.5,
    },
    body: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    temp: {
        fontSize: 40,
        fontWeight: '800',
        color: '#f1f5f9',
        letterSpacing: -1,
    },
    detailsRow: {
        alignItems: 'flex-end',
        gap: 8,
    },
    detailPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    detailText: {
        color: '#cbd5e1',
        fontSize: 13,
        fontWeight: '500',
    },
});
