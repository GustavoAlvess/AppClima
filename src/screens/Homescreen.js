// src/screens/HomeScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    ActivityIndicator,
    StyleSheet,
    TouchableOpacity,
    RefreshControl,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { getCityCoordinates, getWeatherData } from '../services/api';
import { WeatherCard } from '../components/Climacard';

const CIDADES_PADRAO = ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Curitiba'];

export const HomeScreen = ({ onSelectCity }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [weatherList, setWeatherList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    const fetchCitiesData = useCallback(async (citiesToFetch) => {
        setErrorMessage(null);
        try {
            const results = await Promise.all(
                citiesToFetch.map(async (cityName) => {
                    const cities = await getCityCoordinates(cityName);
                    if (!cities || cities.length === 0) return null;

                    const target = cities[0];
                    const weather = await getWeatherData(target.latitude, target.longitude);
                    return { ...target, weather };
                }),
            );

            const validResults = results.filter((item) => item !== null);

            if (validResults.length === 0) {
                setErrorMessage('Nenhuma cidade encontrada.');
            }

            setWeatherList(validResults);
        } catch (error) {
            setErrorMessage('Não foi possível carregar as informações. Verifique sua conexão.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchCitiesData(CIDADES_PADRAO);
    }, [fetchCitiesData]);

    const handleSearch = async () => {
        if (!searchQuery.trim()) return;
        setLoading(true);
        await fetchCitiesData([searchQuery.trim()]);
    };

    const handleRefresh = () => {
        setRefreshing(true);
        fetchCitiesData(searchQuery.trim() ? [searchQuery.trim()] : CIDADES_PADRAO);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#080b12" />

            <View style={styles.titleRow}>
                <Text style={styles.title}>Previsão do Tempo</Text>
                <Text style={styles.titleEmoji}>🌤</Text>
            </View>

            {/* Campo de Pesquisa */}
            <View style={styles.searchContainer}>
                <View style={styles.inputWrapper}>
                    <Ionicons
                        name="search-outline"
                        size={18}
                        color="#64748b"
                        style={styles.inputIcon}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Buscar cidade..."
                        placeholderTextColor="#64748b"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={handleSearch}
                    />
                </View>
                <TouchableOpacity onPress={handleSearch} activeOpacity={0.85}>
                    <LinearGradient
                        colors={['#2dd4bf', '#0d9488']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.searchButton}>
                        <Ionicons name="search" size={20} color="#04241f" />
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            {/* Banner de Erro */}
            {errorMessage && (
                <View style={styles.errorBanner}>
                    <Ionicons name="alert-circle-outline" size={20} color="#f87171" />
                    <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
            )}

            {/* Container Principal */}
            <View style={styles.contentContainer}>
                {loading ? (
                    <View style={styles.centerContainer}>
                        <ActivityIndicator size="large" color="#2dd4bf" />
                        <Text style={styles.loadingText}>Carregando clima...</Text>
                    </View>
                ) : (
                    <FlatList
                        data={weatherList}
                        keyExtractor={(item, index) =>
                            item?.id ? `city-${item.id}` : `city-idx-${index}`
                        }
                        renderItem={({ item }) => (
                            <WeatherCard item={item} onPress={() => onSelectCity(item)} />
                        )}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={handleRefresh}
                                tintColor="#2dd4bf"
                            />
                        }
                        ListEmptyComponent={
                            !errorMessage ? (
                                <Text style={styles.emptyText}>Nenhuma cidade para exibir.</Text>
                            ) : null
                        }
                    />
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#080b12',
        paddingHorizontal: 18,
        paddingTop: 12,
    },
    contentContainer: {
        flex: 1,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: '#f1f5f9',
        letterSpacing: -0.5,
    },
    titleEmoji: {
        fontSize: 22,
    },
    searchContainer: {
        flexDirection: 'row',
        marginBottom: 18,
        gap: 10,
    },
    inputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.10)',
    },
    inputIcon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        paddingVertical: 13,
        color: '#f1f5f9',
        fontSize: 15,
    },
    searchButton: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContainer: {
        paddingBottom: 24,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: '#94a3b8',
        marginTop: 12,
        fontSize: 14,
    },
    errorBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(239,68,68,0.12)',
        padding: 14,
        borderRadius: 14,
        marginBottom: 16,
        gap: 10,
        borderWidth: 1,
        borderColor: 'rgba(239,68,68,0.25)',
    },
    errorText: {
        color: '#fca5a5',
        flex: 1,
        fontSize: 13,
    },
    emptyText: {
        color: '#64748b',
        textAlign: 'center',
        marginTop: 32,
    },
});
