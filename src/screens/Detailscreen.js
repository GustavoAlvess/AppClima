// src/screens/DetailScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

export const DetailScreen = ({ city, onBack }) => {
    const current = city.weather?.current;
    const daily = city.weather?.daily;

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
                    <View style={styles.backIconWrap}>
                        <Ionicons name="arrow-back" size={20} color="#2dd4bf" />
                    </View>
                    <Text style={styles.backText}>Voltar</Text>
                </TouchableOpacity>

                {/* Hero com gradiente */}
                <LinearGradient
                    colors={['#134e4a', '#0f172a']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.heroCard}>
                    <Text style={styles.cityName}>{city.name}</Text>
                    <Text style={styles.country}>{city.country || city.admin1 || ''}</Text>

                    <View style={styles.mainTempBox}>
                        <Text style={styles.mainTemp}>
                            {Math.round(current?.temperature_2m ?? 0)}°
                        </Text>
                        <Text style={styles.subTemp}>Temperatura Atual</Text>
                    </View>
                </LinearGradient>

                <View style={styles.infoGrid}>
                    <BlurView intensity={35} tint="dark" style={styles.infoBox}>
                        <View
                            style={[
                                styles.iconCircle,
                                { backgroundColor: 'rgba(56,189,248,0.15)' },
                            ]}>
                            <Ionicons name="water" size={20} color="#38bdf8" />
                        </View>
                        <Text style={styles.infoValue}>{current?.relative_humidity_2m}%</Text>
                        <Text style={styles.infoLabel}>Umidade</Text>
                    </BlurView>

                    <BlurView intensity={35} tint="dark" style={styles.infoBox}>
                        <View
                            style={[
                                styles.iconCircle,
                                { backgroundColor: 'rgba(45,212,191,0.15)' },
                            ]}>
                            <Ionicons name="flag" size={20} color="#2dd4bf" />
                        </View>
                        <Text style={styles.infoValue}>{current?.wind_speed_10m} km/h</Text>
                        <Text style={styles.infoLabel}>Vento</Text>
                    </BlurView>

                    {daily && daily.temperature_2m_max && (
                        <>
                            <BlurView intensity={35} tint="dark" style={styles.infoBox}>
                                <View
                                    style={[
                                        styles.iconCircle,
                                        { backgroundColor: 'rgba(248,113,113,0.15)' },
                                    ]}>
                                    <Ionicons name="arrow-up-circle" size={20} color="#f87171" />
                                </View>
                                <Text style={styles.infoValue}>
                                    {Math.round(daily.temperature_2m_max[0])}°C
                                </Text>
                                <Text style={styles.infoLabel}>Máxima Hoje</Text>
                            </BlurView>

                            <BlurView intensity={35} tint="dark" style={styles.infoBox}>
                                <View
                                    style={[
                                        styles.iconCircle,
                                        { backgroundColor: 'rgba(74,222,128,0.15)' },
                                    ]}>
                                    <Ionicons name="arrow-down-circle" size={20} color="#4ade80" />
                                </View>
                                <Text style={styles.infoValue}>
                                    {Math.round(daily.temperature_2m_min[0])}°C
                                </Text>
                                <Text style={styles.infoLabel}>Mínima Hoje</Text>
                            </BlurView>
                        </>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#080b12',
        padding: 18,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        gap: 10,
    },
    backIconWrap: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: 'rgba(45,212,191,0.12)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(45,212,191,0.25)',
    },
    backText: {
        color: '#2dd4bf',
        fontSize: 15,
        fontWeight: '600',
    },
    heroCard: {
        borderRadius: 28,
        padding: 24,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(45,212,191,0.15)',
    },
    cityName: {
        fontSize: 30,
        fontWeight: '800',
        color: '#f8fafc',
        letterSpacing: -0.5,
    },
    country: {
        fontSize: 14,
        color: '#5eead4',
        marginBottom: 20,
    },
    mainTempBox: {
        alignItems: 'center',
        paddingVertical: 18,
    },
    mainTemp: {
        fontSize: 72,
        fontWeight: '800',
        color: '#f8fafc',
        letterSpacing: -2,
    },
    subTemp: {
        color: '#94a3b8',
        fontSize: 13,
        marginTop: 4,
    },
    infoGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    infoBox: {
        flex: 1,
        minWidth: '45%',
        borderRadius: 20,
        padding: 18,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.10)',
        overflow: 'hidden',
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoValue: {
        fontSize: 19,
        fontWeight: '700',
        color: '#f8fafc',
        marginTop: 10,
    },
    infoLabel: {
        fontSize: 12,
        color: '#64748b',
        marginTop: 2,
    },
});
