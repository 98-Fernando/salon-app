
// App.js
import React, { useState, useEffect, createContext } from "react";
import { SafeAreaView, View, Text, TouchableOpacity, FlatList, Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Stack = createNativeStackNavigator();

const MOCK_SERVICES = [
  { id: "s1", category: "Corte", title: "Corte Mujer", price: 30000, duration: 50 },
  { id: "s2", category: "Corte", title: "Corte Hombre", price: 20000, duration: 30 },
  { id: "s3", category: "Tintura", title: "Tintura Completa", price: 80000, duration: 120 },
  { id: "s4", category: "Maquillaje", title: "Maquillaje Social", price: 40000, duration: 60 },
];

const MOCK_STYLISTS = [
  { id: "e1", name: "Ana Gómez", rating: 4.8 },
  { id: "e2", name: "Diego Perez", rating: 4.5 },
];

const AppContext = createContext();

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, padding: 20, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 24, fontWeight: "700", marginBottom: 12 }}>💇‍♀️ Glamour Studio</Text>

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 16 }}>
        <TouchableOpacity onPress={() => navigation.navigate("Booking")} style={btnStyle}>
          <Text style={{ color: "#fff" }}>Agendar Cita</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Services")} style={[btnStyle, { backgroundColor: "#111827" }]}>
          <Text style={{ color: "#fff" }}>Ver Servicios</Text>
        </TouchableOpacity>
      </View>

      <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 8 }}>Nuestros Servicios</Text>
      <FlatList
        data={MOCK_SERVICES}
        keyExtractor={(i) => i.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate("ServiceDetail", { service: item })} style={{ width: 200, marginRight: 12, padding: 12, borderRadius: 12, backgroundColor: "#F3F4F6" }}>
            <View style={{ height: 100, backgroundColor: "#fff", borderRadius: 8, justifyContent: "center", alignItems: "center" }}>
              <Text style={{ fontSize: 16 }}>{item.title}</Text>
            </View>
            <Text style={{ marginTop: 8 }}>{item.price.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

function ServicesScreen({ navigation }) {
  const render = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate("ServiceDetail", { service: item })} style={{ padding: 12, borderBottomWidth: 1, borderColor: "#E5E7EB" }}>
      <Text style={{ fontSize: 16, fontWeight: "600" }}>{item.title}</Text>
      <Text style={{ color: "#6B7280" }}>{item.duration} min • {item.price.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <FlatList data={MOCK_SERVICES} keyExtractor={i => i.id} renderItem={render} />
    </SafeAreaView>
  );
}

function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;
  const [selectedStylist, setSelectedStylist] = useState(MOCK_STYLISTS[0]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0,10));
  const { addBooking } = React.useContext(AppContext);

  const confirm = async () => {
    const booking = {
      id: `b-${Date.now()}`,
      serviceId: service.id,
      serviceTitle: service.title,
      stylist: selectedStylist,
      date: selectedDate,
      time: "10:00",
      price: service.price
    };
    await addBooking(booking);
    Alert.alert("Cita agendada", `Tu cita para ${service.title} está confirmada para el ${booking.date} a las ${booking.time}`);
    navigation.navigate("MyBookings");
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 20, fontWeight: "700" }}>{service.title}</Text>
      <Text style={{ marginTop: 8 }}>{service.duration} min • {service.price.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</Text>

      <View style={{ marginTop: 16 }}>
        <Text style={{ fontWeight: "600" }}>Seleccionar estilista</Text>
        {MOCK_STYLISTS.map(s => (
          <TouchableOpacity key={s.id} onPress={() => setSelectedStylist(s)} style={{ padding: 10, marginTop: 8, borderRadius: 8, backgroundColor: selectedStylist.id===s.id ? "#E91E63" : "#F3F4F6" }}>
            <Text style={{ color: selectedStylist.id===s.id ? "#fff" : "#111" }}>{s.name} • {s.rating}⭐</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ marginTop: 16 }}>
        <Text style={{ fontWeight: "600" }}>Seleccionar fecha (YYYY-MM-DD)</Text>
        <TouchableOpacity onPress={() => {
          const next = new Date(); next.setDate(next.getDate() + 1);
          setSelectedDate(next.toISOString().slice(0,10));
        }} style={{ marginTop: 8, padding: 10, borderRadius: 8, backgroundColor: "#F3F4F6" }}>
          <Text>{selectedDate} (toca para cambiar a mañana)</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={confirm} style={[btnStyle, { marginTop: 24 }]}>
        <Text style={{ color: "#fff" }}>Confirmar Cita</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function MyBookingsScreen() {
  const { bookings, cancelBooking } = React.useContext(AppContext);

  const render = ({ item }) => (
    <View style={{ padding: 12, borderBottomWidth: 1, borderColor: "#E5E7EB" }}>
      <Text style={{ fontWeight: "600" }}>{item.serviceTitle}</Text>
      <Text style={{ color: "#6B7280" }}>{item.date} • {item.time} • {item.stylist.name}</Text>
      <View style={{ flexDirection: "row", marginTop: 8 }}>
        <TouchableOpacity onPress={() => Alert.alert("Reprogramar", "Funcionalidad de reprogramar (pendiente)").catch(()=>{})} style={{ marginRight: 12 }}>
          <Text style={{ color: "#111827" }}>Reprogramar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => cancelBooking(item.id)}>
          <Text style={{ color: "#E11D48" }}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
    {bookings.length === 0 ? <View style={{ padding: 20 }}><Text>No tienes citas programadas.</Text></View> :
    <FlatList data={bookings} keyExtractor={i=>i.id} renderItem={render} />}
  </SafeAreaView>;
}

function AppProvider({ children }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("@bookings");
        if (raw) setBookings(JSON.parse(raw));
      } catch (e) { console.warn(e); }
    })();
  }, []);

  const persist = async (next) => {
    setBookings(next);
    try { await AsyncStorage.setItem("@bookings", JSON.stringify(next)); } catch(e){ console.warn(e); }
  };

  const addBooking = async (b) => {
    const next = [b, ...bookings];
    await persist(next);
  };

  const cancelBooking = async (id) => {
    const next = bookings.filter(x => x.id !== id);
    await persist(next);
  };

  return (
    <AppContext.Provider value={{ bookings, addBooking, cancelBooking }}>
      {children}
    </AppContext.Provider>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Services" component={ServicesScreen} />
          <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} options={{ title: "Detalle del servicio" }} />
          <Stack.Screen name="Booking" component={ServicesScreen} options={{ title: "Agendar" }} />
          <Stack.Screen name="MyBookings" component={MyBookingsScreen} options={{ title: "Mis Citas" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}

const btnStyle = {
  paddingVertical: 12,
  paddingHorizontal: 18,
  borderRadius: 12,
  backgroundColor: "#E91E63",
  alignItems: "center",
  justifyContent: "center"
};
