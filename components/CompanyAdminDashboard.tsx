'use client';
// @ts-nocheck

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─────────────────────────────────────────────────────────
// MOCK DATABASE — Remplace Duffel API
// ─────────────────────────────────────────────────────────

const MOCK_FLIGHTS_DB = [
  // DSS → CDG
  { id:"MFL001", total_amount:"740000", total_currency:"XOF", owner:{ name:"Air France", iata_code:"AF", logo_symbol_url:null },
    slices:[{ duration:"PT6H20M", segments:[{ departing_at:"2026-02-25T22:10:00", arriving_at:"2026-02-26T06:30:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"CDG", name:"Aéroport Charles de Gaulle" }, operating_carrier:{ name:"Air France", iata_code:"AF", logo_symbol_url:null }, operating_carrier_flight_number:"718" }] }] },
  { id:"MFL002", total_amount:"195000", total_currency:"XOF", owner:{ name:"Transavia", iata_code:"TO", logo_symbol_url:null },
    slices:[{ duration:"PT6H25M", segments:[{ departing_at:"2026-02-25T14:45:00", arriving_at:"2026-02-25T23:10:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"ORY", name:"Paris Orly" }, operating_carrier:{ name:"Transavia", iata_code:"TO", logo_symbol_url:null }, operating_carrier_flight_number:"751" }] }] },
  { id:"MFL003", total_amount:"580000", total_currency:"XOF", owner:{ name:"Royal Air Maroc", iata_code:"AT", logo_symbol_url:null },
    slices:[{ duration:"PT8H20M", segments:[{ departing_at:"2026-02-25T08:30:00", arriving_at:"2026-02-25T18:50:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"CDG", name:"Aéroport Charles de Gaulle" }, operating_carrier:{ name:"Royal Air Maroc", iata_code:"AT", logo_symbol_url:null }, operating_carrier_flight_number:"571" }] }] },
  { id:"MFL004", total_amount:"285000", total_currency:"XOF", owner:{ name:"Air France", iata_code:"AF", logo_symbol_url:null },
    slices:[{ duration:"PT6H20M", segments:[{ departing_at:"2026-02-25T10:25:00", arriving_at:"2026-02-25T16:45:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"CDG", name:"Aéroport Charles de Gaulle" }, operating_carrier:{ name:"Air France", iata_code:"AF", logo_symbol_url:null }, operating_carrier_flight_number:"717" }] }] },
  // DSS → CMN
  { id:"MFL005", total_amount:"390000", total_currency:"XOF", owner:{ name:"Royal Air Maroc", iata_code:"AT", logo_symbol_url:null },
    slices:[{ duration:"PT4H10M", segments:[{ departing_at:"2026-02-25T10:15:00", arriving_at:"2026-02-25T14:25:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"CMN", name:"Aéroport Mohammed V" }, operating_carrier:{ name:"Royal Air Maroc", iata_code:"AT", logo_symbol_url:null }, operating_carrier_flight_number:"565" }] }] },
  { id:"MFL006", total_amount:"310000", total_currency:"XOF", owner:{ name:"Air Sénégal", iata_code:"HC", logo_symbol_url:null },
    slices:[{ duration:"PT4H25M", segments:[{ departing_at:"2026-02-25T16:40:00", arriving_at:"2026-02-25T21:05:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"CMN", name:"Aéroport Mohammed V" }, operating_carrier:{ name:"Air Sénégal", iata_code:"HC", logo_symbol_url:null }, operating_carrier_flight_number:"225" }] }] },
  // DSS → ABJ
  { id:"MFL007", total_amount:"295000", total_currency:"XOF", owner:{ name:"Air Côte d'Ivoire", iata_code:"HF", logo_symbol_url:null },
    slices:[{ duration:"PT3H15M", segments:[{ departing_at:"2026-02-25T09:30:00", arriving_at:"2026-02-25T12:45:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"ABJ", name:"Aéroport Felix Houphouet Boigny" }, operating_carrier:{ name:"Air Côte d'Ivoire", iata_code:"HF", logo_symbol_url:null }, operating_carrier_flight_number:"450" }] }] },
  { id:"MFL008", total_amount:"320000", total_currency:"XOF", owner:{ name:"Air France", iata_code:"AF", logo_symbol_url:null },
    slices:[{ duration:"PT3H15M", segments:[{ departing_at:"2026-02-25T14:20:00", arriving_at:"2026-02-25T17:35:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"ABJ", name:"Aéroport Felix Houphouet Boigny" }, operating_carrier:{ name:"Air France", iata_code:"AF", logo_symbol_url:null }, operating_carrier_flight_number:"703" }] }] },
  // DSS → LOS
  { id:"MFL009", total_amount:"340000", total_currency:"XOF", owner:{ name:"Air Peace", iata_code:"P4", logo_symbol_url:null },
    slices:[{ duration:"PT3H45M", segments:[{ departing_at:"2026-02-25T07:15:00", arriving_at:"2026-02-25T11:00:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"LOS", name:"Aéroport Murtala Muhammed" }, operating_carrier:{ name:"Air Peace", iata_code:"P4", logo_symbol_url:null }, operating_carrier_flight_number:"600" }] }] },
  // DSS → LBV
  { id:"MFL010", total_amount:"375000", total_currency:"XOF", owner:{ name:"Afrijet", iata_code:"JF", logo_symbol_url:null },
    slices:[{ duration:"PT3H50M", segments:[{ departing_at:"2026-02-25T11:30:00", arriving_at:"2026-02-25T15:20:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"LBV", name:"Aéroport Léon-Mba" }, operating_carrier:{ name:"Afrijet", iata_code:"JF", logo_symbol_url:null }, operating_carrier_flight_number:"302" }] }] },
  // DSS → ACC
  { id:"MFL011", total_amount:"240000", total_currency:"XOF", owner:{ name:"Africa World Airlines", iata_code:"AW", logo_symbol_url:null },
    slices:[{ duration:"PT2H45M", segments:[{ departing_at:"2026-02-25T06:45:00", arriving_at:"2026-02-25T09:30:00", origin:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, destination:{ iata_code:"ACC", name:"Aéroport Kotoka" }, operating_carrier:{ name:"Africa World Airlines", iata_code:"AW", logo_symbol_url:null }, operating_carrier_flight_number:"101" }] }] },
  // CDG → DSS
  { id:"MFL012", total_amount:"740000", total_currency:"XOF", owner:{ name:"Air France", iata_code:"AF", logo_symbol_url:null },
    slices:[{ duration:"PT6H20M", segments:[{ departing_at:"2026-03-25T10:25:00", arriving_at:"2026-03-25T14:45:00", origin:{ iata_code:"CDG", name:"Aéroport Charles de Gaulle" }, destination:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, operating_carrier:{ name:"Air France", iata_code:"AF", logo_symbol_url:null }, operating_carrier_flight_number:"718" }] }] },
  { id:"MFL013", total_amount:"175000", total_currency:"XOF", owner:{ name:"Corsair", iata_code:"SS", logo_symbol_url:null },
    slices:[{ duration:"PT6H35M", segments:[{ departing_at:"2026-03-25T22:30:00", arriving_at:"2026-03-26T03:05:00", origin:{ iata_code:"ORY", name:"Paris Orly" }, destination:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, operating_carrier:{ name:"Corsair", iata_code:"SS", logo_symbol_url:null }, operating_carrier_flight_number:"870" }] }] },
  // CMN → DSS
  { id:"MFL014", total_amount:"390000", total_currency:"XOF", owner:{ name:"Royal Air Maroc", iata_code:"AT", logo_symbol_url:null },
    slices:[{ duration:"PT3H55M", segments:[{ departing_at:"2026-03-25T09:00:00", arriving_at:"2026-03-25T12:55:00", origin:{ iata_code:"CMN", name:"Aéroport Mohammed V" }, destination:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, operating_carrier:{ name:"Royal Air Maroc", iata_code:"AT", logo_symbol_url:null }, operating_carrier_flight_number:"564" }] }] },
  // ABJ → DSS
  { id:"MFL015", total_amount:"295000", total_currency:"XOF", owner:{ name:"Air Côte d'Ivoire", iata_code:"HF", logo_symbol_url:null },
    slices:[{ duration:"PT3H15M", segments:[{ departing_at:"2026-03-25T13:30:00", arriving_at:"2026-03-25T16:45:00", origin:{ iata_code:"ABJ", name:"Aéroport Felix Houphouet Boigny" }, destination:{ iata_code:"DSS", name:"Aéroport Léopold Sédar Senghor" }, operating_carrier:{ name:"Air Côte d'Ivoire", iata_code:"HF", logo_symbol_url:null }, operating_carrier_flight_number:"451" }] }] },
];

// ─────────────────────────────────────────────────────────
// MOCK HOTELS DATABASE
// ─────────────────────────────────────────────────────────
const MOCK_HOTELS_DB = [
  // ── DAKAR ──
  { id:"HT001", name:"Radisson Blu Dakar Sea Plaza", city:"Dakar", country:"Sénégal", stars:5,
    address:"Rue de Thiong, Plateau, Dakar", phone:"+221 33 849 06 66",
    amenities:["WiFi","Piscine","Spa","Restaurant gastronomique","Salle sport","Transfer aéroport","Business center","Bar rooftop"],
    rooms:{ "Chambre Standard":145000, "Chambre Deluxe Vue Mer":195000, "Suite Junior":285000, "Suite Présidentielle":480000 },
    currency:"XOF", rating:4.6, reviews:428, breakfast_price:18000, parking:true, pool:true, spa:true,
    policies:{ checkin:"14:00", checkout:"12:00", cancel:"72h avant", pets:false } },
  { id:"HT002", name:"King Fahd Palace Hotel & Resort", city:"Dakar", country:"Sénégal", stars:5,
    address:"Boulevard de la Corniche Ouest, Dakar", phone:"+221 33 869 10 00",
    amenities:["WiFi","Piscine olympique","Spa","4 restaurants","Plage privée","Casino","Golf 9 trous","Tennis"],
    rooms:{ "Chambre Deluxe":165000, "Junior Suite":245000, "Suite Palace":420000, "Suite Royale":680000 },
    currency:"XOF", rating:4.7, reviews:612, breakfast_price:22000, parking:true, pool:true, spa:true,
    policies:{ checkin:"15:00", checkout:"11:00", cancel:"48h avant", pets:false } },
  { id:"HT003", name:"Novotel Dakar", city:"Dakar", country:"Sénégal", stars:4,
    address:"Plateau - Rue de Thiong, Dakar", phone:"+221 33 849 96 60",
    amenities:["WiFi","Piscine","Restaurant","Bar","Salle sport","Business center","Navette aéroport"],
    rooms:{ "Chambre Standard":89000, "Chambre Supérieure":115000, "Suite Executive":185000 },
    currency:"XOF", rating:4.2, reviews:891, breakfast_price:14000, parking:true, pool:true, spa:false,
    policies:{ checkin:"14:00", checkout:"12:00", cancel:"24h avant", pets:false } },
  { id:"HT004", name:"Onomo Hotel Dakar Almadies", city:"Dakar", country:"Sénégal", stars:4,
    address:"Route des Almadies, Dakar", phone:"+221 33 869 09 00",
    amenities:["WiFi","Piscine","Restaurant","Bar","Navette aéroport","Salle de réunion"],
    rooms:{ "Chambre Standard":76000, "Chambre Supérieure":95000, "Suite":148000 },
    currency:"XOF", rating:4.0, reviews:345, breakfast_price:12000, parking:true, pool:true, spa:false,
    policies:{ checkin:"14:00", checkout:"12:00", cancel:"24h avant", pets:false } },
  { id:"HT005", name:"Terrou-Bi Beach Resort", city:"Dakar", country:"Sénégal", stars:5,
    address:"Boulevard Martin Luther King, Corniche, Dakar", phone:"+221 33 839 90 90",
    amenities:["WiFi","Plage privée","2 piscines","Spa","2 restaurants","Casino","Tennis","Water sports"],
    rooms:{ "Bungalow Jardin":155000, "Bungalow Vue Mer":210000, "Suite Bungalow":340000 },
    currency:"XOF", rating:4.5, reviews:503, breakfast_price:20000, parking:true, pool:true, spa:true,
    policies:{ checkin:"15:00", checkout:"11:00", cancel:"72h avant", pets:false } },
  // ── PARIS ──
  { id:"HT006", name:"Hôtel Le Méridien Étoile Paris", city:"Paris", country:"France", stars:4,
    address:"81 Bd Gouvion-Saint-Cyr, Paris 17e", phone:"+33 1 40 68 34 34",
    amenities:["WiFi","Restaurant Jazz Club","Bar","Business center","Conciergerie","Blanchisserie"],
    rooms:{ "Chambre Classique":285000, "Chambre Supérieure":345000, "Suite Junior":520000, "Suite Deluxe":720000 },
    currency:"XOF", rating:4.3, reviews:1204, breakfast_price:35000, parking:false, pool:false, spa:false,
    policies:{ checkin:"15:00", checkout:"12:00", cancel:"48h avant", pets:true } },
  { id:"HT007", name:"Pullman Paris Centre-Bercy", city:"Paris", country:"France", stars:4,
    address:"1 Rue de Libourne, Paris 12e", phone:"+33 1 44 67 34 00",
    amenities:["WiFi","Restaurant","Bar","Spa","Salle sport","Business center","Parking"],
    rooms:{ "Chambre Classique":248000, "Chambre Supérieure":298000, "Suite Junior":450000 },
    currency:"XOF", rating:4.4, reviews:987, breakfast_price:32000, parking:true, pool:false, spa:true,
    policies:{ checkin:"15:00", checkout:"12:00", cancel:"24h avant", pets:false } },
  { id:"HT008", name:"Sofitel Paris Le Faubourg", city:"Paris", country:"France", stars:5,
    address:"15 Rue Boissy d'Anglas, Paris 8e", phone:"+33 1 44 94 14 14",
    amenities:["WiFi","Restaurant gastronomique","Bar lounge","Spa So","Conciergerie 24h","Service voiturier"],
    rooms:{ "Chambre Supérieure":485000, "Chambre Luxe":620000, "Suite":980000, "Suite Présidentielle":1800000 },
    currency:"XOF", rating:4.8, reviews:724, breakfast_price:55000, parking:true, pool:false, spa:true,
    policies:{ checkin:"15:00", checkout:"12:00", cancel:"72h avant", pets:true } },
  // ── CASABLANCA ──
  { id:"HT009", name:"Hyatt Regency Casablanca", city:"Casablanca", country:"Maroc", stars:5,
    address:"Place des Nations Unies, Casablanca", phone:"+212 522 43 12 34",
    amenities:["WiFi","Piscine rooftop","Spa","3 restaurants","Club lounge","Business center","Salle sport"],
    rooms:{ "Chambre Standard":195000, "Chambre King Deluxe":245000, "Suite Regency":420000, "Suite Présidentielle":780000 },
    currency:"XOF", rating:4.6, reviews:734, breakfast_price:28000, parking:true, pool:true, spa:true,
    policies:{ checkin:"15:00", checkout:"12:00", cancel:"48h avant", pets:false } },
  { id:"HT010", name:"Sofitel Casablanca Tour Blanche", city:"Casablanca", country:"Maroc", stars:5,
    address:"Quartier des affaires Sidi Maarouf, Casablanca", phone:"+212 522 97 80 00",
    amenities:["WiFi","Rooftop bar","Restaurant gastronomique","Spa","Vue panoramique","Business center"],
    rooms:{ "Chambre Luxury":210000, "Chambre Prestige":265000, "Suite":490000 },
    currency:"XOF", rating:4.7, reviews:521, breakfast_price:30000, parking:true, pool:false, spa:true,
    policies:{ checkin:"14:00", checkout:"12:00", cancel:"72h avant", pets:false } },
  // ── ABIDJAN ──
  { id:"HT011", name:"Sofitel Abidjan Hôtel Ivoire", city:"Abidjan", country:"Côte d'Ivoire", stars:5,
    address:"Boulevard Hassan II, Cocody, Abidjan", phone:"+225 27 20 20 00 00",
    amenities:["WiFi","Piscine olympique","Patinoire","Casino","3 restaurants","Spa","Tennis","Plage lac"],
    rooms:{ "Chambre Supérieure":175000, "Chambre Deluxe":220000, "Suite Ivoire":395000, "Suite Présidentielle":680000 },
    currency:"XOF", rating:4.5, reviews:618, breakfast_price:24000, parking:true, pool:true, spa:true,
    policies:{ checkin:"15:00", checkout:"11:00", cancel:"48h avant", pets:false } },
  { id:"HT012", name:"Pullman Abidjan", city:"Abidjan", country:"Côte d'Ivoire", stars:4,
    address:"Avenue du Dr. Jamot, Cocody, Abidjan", phone:"+225 27 20 22 38 38",
    amenities:["WiFi","Piscine","Restaurant","Bar","Salle sport","Business center","Navette aéroport"],
    rooms:{ "Chambre Standard":128000, "Chambre Supérieure":158000, "Suite Executive":265000 },
    currency:"XOF", rating:4.3, reviews:402, breakfast_price:18000, parking:true, pool:true, spa:false,
    policies:{ checkin:"14:00", checkout:"12:00", cancel:"24h avant", pets:false } },
  // ── LAGOS ──
  { id:"HT013", name:"Eko Hotels & Suites Lagos", city:"Lagos", country:"Nigéria", stars:5,
    address:"Plot 1415 Adetokunbo Ademola Street, Victoria Island, Lagos", phone:"+234 1 277 8000",
    amenities:["WiFi","3 piscines","Spa","6 restaurants","Casino","Centre de conférences","Salle sport"],
    rooms:{ "Chambre Deluxe":185000, "Suite Executive":280000, "Suite Présidentielle":520000 },
    currency:"XOF", rating:4.4, reviews:892, breakfast_price:25000, parking:true, pool:true, spa:true,
    policies:{ checkin:"15:00", checkout:"12:00", cancel:"48h avant", pets:false } },
  // ── ACCRA ──
  { id:"HT014", name:"Kempinski Hotel Gold Coast City", city:"Accra", country:"Ghana", stars:5,
    address:"Gamel Abdul Nasser Avenue, Accra", phone:"+233 302 711 711",
    amenities:["WiFi","Piscine","Spa","2 restaurants","Rooftop bar","Business center","Salle sport"],
    rooms:{ "Chambre Deluxe":168000, "Suite Junior":245000, "Suite Présidentielle":480000 },
    currency:"XOF", rating:4.5, reviews:567, breakfast_price:22000, parking:true, pool:true, spa:true,
    policies:{ checkin:"14:00", checkout:"12:00", cancel:"48h avant", pets:false } },
  // ── LIBREVILLE ──
  { id:"HT015", name:"Intercontinental Libreville", city:"Libreville", country:"Gabon", stars:5,
    address:"Bord de mer, Centre-ville, Libreville", phone:"+241 01 72 44 44",
    amenities:["WiFi","Piscine","Spa","Restaurant","Bar","Business center","Transfer aéroport"],
    rooms:{ "Chambre Standard":195000, "Chambre Supérieure":245000, "Suite":420000 },
    currency:"XOF", rating:4.2, reviews:289, breakfast_price:26000, parking:true, pool:true, spa:true,
    policies:{ checkin:"14:00", checkout:"12:00", cancel:"48h avant", pets:false } },
];

// ─────────────────────────────────────────────────────────
// MOCK CARS DATABASE
// ─────────────────────────────────────────────────────────
const MOCK_CARS_DB = [
  // ── DAKAR ──
  { id:"CAR001", company:"Avis Sénégal", city:"Dakar", country:"Sénégal", model:"Toyota Corolla", category:"Économique",
    passengers:5, bags:2, transmission:"Automatique", ac:true, fuel:"Essence",
    price_per_day:25000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:15000,
    pickup_locations:["Aéroport DSS","Centre-ville Dakar","Hôtel (sur demande)"],
    features:["Bluetooth","GPS","USB charge"], deposit:150000 },
  { id:"CAR002", company:"Hertz Sénégal", city:"Dakar", country:"Sénégal", model:"Toyota Land Cruiser Prado", category:"SUV Premium",
    passengers:7, bags:5, transmission:"Automatique", ac:true, fuel:"Diesel",
    price_per_day:68000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:22000,
    pickup_locations:["Aéroport DSS","Centre-ville Dakar"],
    features:["4x4","GPS","Bluetooth","Toit ouvrant","Caméra recul"], deposit:300000 },
  { id:"CAR003", company:"Budget Sénégal", city:"Dakar", country:"Sénégal", model:"Hyundai Tucson", category:"SUV Compact",
    passengers:5, bags:3, transmission:"Automatique", ac:true, fuel:"Essence",
    price_per_day:42000, currency:"XOF", mileage:"300 km/jour", insurance:true,
    driver_available:true, driver_cost_per_day:18000,
    pickup_locations:["Aéroport DSS","Plateau Dakar"],
    features:["GPS","Bluetooth","Caméra recul"], deposit:200000 },
  { id:"CAR004", company:"CFAO Mobility", city:"Dakar", country:"Sénégal", model:"Mercedes Classe E 220d", category:"Berline Prestige",
    passengers:4, bags:3, transmission:"Automatique", ac:true, fuel:"Diesel",
    price_per_day:98000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:28000,
    pickup_locations:["Centre-ville Dakar","Hôtel (sur demande)","Aéroport DSS"],
    features:["GPS","Cuir","Toit panoramique","Système audio premium","Bluetooth"], deposit:400000 },
  { id:"CAR005", company:"Avis Sénégal", city:"Dakar", country:"Sénégal", model:"Renault Duster", category:"SUV Familial",
    passengers:5, bags:4, transmission:"Manuelle", ac:true, fuel:"Diesel",
    price_per_day:35000, currency:"XOF", mileage:"250 km/jour", insurance:true,
    driver_available:true, driver_cost_per_day:16000,
    pickup_locations:["Aéroport DSS","Centre-ville Dakar"],
    features:["4x4","Bluetooth","USB"], deposit:175000 },
  // ── PARIS ──
  { id:"CAR006", company:"Europcar Paris", city:"Paris", country:"France", model:"Peugeot 508 SW", category:"Break Affaires",
    passengers:5, bags:4, transmission:"Automatique", ac:true, fuel:"Diesel",
    price_per_day:185000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:false, driver_cost_per_day:0,
    pickup_locations:["Paris CDG Aéroport T1","Paris CDG Aéroport T2","Paris Orly"],
    features:["GPS","Bluetooth","Caméra recul","Régulateur adaptif"], deposit:500000 },
  { id:"CAR007", company:"Sixt Paris", city:"Paris", country:"France", model:"BMW Série 5 xDrive", category:"Berline Premium",
    passengers:5, bags:3, transmission:"Automatique", ac:true, fuel:"Diesel",
    price_per_day:285000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:95000,
    pickup_locations:["Paris CDG Aéroport","Paris Centre","Paris Orly"],
    features:["GPS","Cuir","Head-up display","Système iDrive","Toit ouvrant"], deposit:800000 },
  { id:"CAR008", company:"Hertz Paris", city:"Paris", country:"France", model:"Mercedes Classe V (7 places)", category:"Van Business",
    passengers:7, bags:7, transmission:"Automatique", ac:true, fuel:"Diesel",
    price_per_day:320000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:110000,
    pickup_locations:["Paris CDG Aéroport T2","Paris Centre"],
    features:["GPS","7 sièges","Grande soute","Bluetooth","USB multiple"], deposit:600000 },
  // ── CASABLANCA ──
  { id:"CAR009", company:"Avis Maroc", city:"Casablanca", country:"Maroc", model:"Dacia Duster", category:"SUV Économique",
    passengers:5, bags:3, transmission:"Manuelle", ac:true, fuel:"Diesel",
    price_per_day:38000, currency:"XOF", mileage:"250 km/jour", insurance:true,
    driver_available:true, driver_cost_per_day:14000,
    pickup_locations:["Aéroport Mohammed V (CMN)","Centre Casablanca"],
    features:["4x4","Bluetooth","USB"], deposit:180000 },
  { id:"CAR010", company:"Hertz Maroc", city:"Casablanca", country:"Maroc", model:"Mercedes Classe C 200", category:"Berline Prestige",
    passengers:4, bags:3, transmission:"Automatique", ac:true, fuel:"Essence",
    price_per_day:92000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:24000,
    pickup_locations:["Aéroport CMN","Centre Casablanca","Hôtel sur demande"],
    features:["GPS","Cuir","Bluetooth","Caméra recul"], deposit:380000 },
  { id:"CAR011", company:"Budget Maroc", city:"Casablanca", country:"Maroc", model:"Renault Clio", category:"Citadine",
    passengers:4, bags:2, transmission:"Manuelle", ac:true, fuel:"Essence",
    price_per_day:28000, currency:"XOF", mileage:"200 km/jour", insurance:true,
    driver_available:false, driver_cost_per_day:0,
    pickup_locations:["Aéroport CMN","Centre Casablanca"],
    features:["Bluetooth","USB"], deposit:120000 },
  // ── ABIDJAN ──
  { id:"CAR012", company:"Hertz Abidjan", city:"Abidjan", country:"Côte d'Ivoire", model:"Toyota Hilux Double Cab", category:"Pick-up 4x4",
    passengers:5, bags:4, transmission:"Manuelle", ac:true, fuel:"Diesel",
    price_per_day:58000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:20000,
    pickup_locations:["Aéroport ABJ","Plateau Abidjan","Cocody"],
    features:["4x4","GPS","Bluetooth","Benne"], deposit:280000 },
  { id:"CAR013", company:"Avis Abidjan", city:"Abidjan", country:"Côte d'Ivoire", model:"Toyota Land Cruiser 200", category:"SUV Luxe",
    passengers:7, bags:5, transmission:"Automatique", ac:true, fuel:"Diesel",
    price_per_day:95000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:25000,
    pickup_locations:["Aéroport ABJ","Plateau Abidjan"],
    features:["4x4","GPS","Cuir","7 places","Bluetooth","Caméra 360°"], deposit:450000 },
  // ── LAGOS ──
  { id:"CAR014", company:"Hertz Nigeria", city:"Lagos", country:"Nigéria", model:"Toyota Camry", category:"Berline",
    passengers:5, bags:3, transmission:"Automatique", ac:true, fuel:"Essence",
    price_per_day:48000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:18000,
    pickup_locations:["Aéroport LOS","Victoria Island Lagos","Lekki"],
    features:["GPS","Bluetooth","Caméra recul"], deposit:220000 },
  // ── ACCRA ──
  { id:"CAR015", company:"Europcar Ghana", city:"Accra", country:"Ghana", model:"Hyundai Santa Fe", category:"SUV",
    passengers:7, bags:4, transmission:"Automatique", ac:true, fuel:"Essence",
    price_per_day:52000, currency:"XOF", mileage:"Illimité", insurance:true,
    driver_available:true, driver_cost_per_day:19000,
    pickup_locations:["Aéroport ACC Kotoka","East Legon Accra"],
    features:["7 places","GPS","Bluetooth","Toit ouvrant"], deposit:260000 },
];

// ─────────────────────────────────────────────────────────
// MOCK API — Hôtels & Voitures
// ─────────────────────────────────────────────────────────

type HotelSearchParams = { city?: string; checkin?: string; checkout?: string; stars?: number };
async function mockSearchHotels(params: HotelSearchParams) {
  const { city, checkin, checkout, stars } = params || {};
  await new Promise(r => setTimeout(r, 800));
  let results = MOCK_HOTELS_DB;
  if (city && city.trim()) {
    const q = city.toLowerCase();
    results = results.filter(h =>
      h.city.toLowerCase().includes(q) || h.country.toLowerCase().includes(q)
    );
  }
  if (results.length === 0) results = MOCK_HOTELS_DB;
  return results;
}

type BookHotelParams = { hotelId: string; roomType: string; checkin?: string; checkout?: string; employeeData: any };
async function mockBookHotel(params: BookHotelParams) {
  const { hotelId, roomType, checkin, checkout, employeeData } = params || {};
  await new Promise(r => setTimeout(r, 1000));
  const ref = generateMockRef();
  return {
    id: `HTL-${Date.now()}-${Math.random().toString(36).substring(2,6).toUpperCase()}`,
    booking_reference: ref,
    status: 'confirmed',
    guest: `${employeeData.firstName} ${employeeData.lastName}`,
    created_at: new Date().toISOString(),
  };
}

type CarSearchParams = { city?: string; pickupDate?: string; returnDate?: string };
async function mockSearchCars(params: CarSearchParams) {
  const { city, pickupDate, returnDate } = params || {};
  await new Promise(r => setTimeout(r, 700));
  let results = MOCK_CARS_DB;
  if (city && city.trim()) {
    const q = city.toLowerCase();
    results = results.filter(c =>
      c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
    );
  }
  if (results.length === 0) results = MOCK_CARS_DB;
  return results;
}

type BookCarParams = { carId: string; pickupDate?: string; returnDate?: string; withDriver?: boolean; employeeData: any };
async function mockBookCar(params: BookCarParams) {
  const { carId, pickupDate, returnDate, withDriver, employeeData } = params || {};
  await new Promise(r => setTimeout(r, 900));
  const ref = generateMockRef();
  return {
    id: `CAR-${Date.now()}-${Math.random().toString(36).substring(2,6).toUpperCase()}`,
    booking_reference: ref,
    status: 'confirmed',
    driver: `${employeeData.firstName} ${employeeData.lastName}`,
    created_at: new Date().toISOString(),
  };
}

const MOCK_LOCATIONS_DB = [
  { iata_code:"DSS", city_name:"Dakar", name:"Aéroport Léopold Sédar Senghor", country_code:"SN", type:"airport" },
  { iata_code:"CDG", city_name:"Paris", name:"Aéroport Charles de Gaulle", country_code:"FR", type:"airport" },
  { iata_code:"ORY", city_name:"Paris", name:"Paris Orly", country_code:"FR", type:"airport" },
  { iata_code:"CMN", city_name:"Casablanca", name:"Aéroport Mohammed V", country_code:"MA", type:"airport" },
  { iata_code:"ABJ", city_name:"Abidjan", name:"Aéroport Felix Houphouet Boigny", country_code:"CI", type:"airport" },
  { iata_code:"LOS", city_name:"Lagos", name:"Aéroport Murtala Muhammed", country_code:"NG", type:"airport" },
  { iata_code:"ACC", city_name:"Accra", name:"Aéroport Kotoka", country_code:"GH", type:"airport" },
  { iata_code:"LBV", city_name:"Libreville", name:"Aéroport Léon-Mba", country_code:"GA", type:"airport" },
  { iata_code:"CON", city_name:"Conakry", name:"Aéroport Ahmed Sékou Touré", country_code:"GN", type:"airport" },
  { iata_code:"LHR", city_name:"London", name:"London Heathrow", country_code:"GB", type:"airport" },
  { iata_code:"DXB", city_name:"Dubai", name:"Dubai International", country_code:"AE", type:"airport" },
  { iata_code:"SIN", city_name:"Singapore", name:"Singapore Changi", country_code:"SG", type:"airport" },
  { iata_code:"IAH", city_name:"Houston", name:"George Bush Intercontinental", country_code:"US", type:"airport" },
  { iata_code:"DKR", city_name:"Dakar", name:"Dakar (tous aéroports)", country_code:"SN", type:"city" },
  { iata_code:"PAR", city_name:"Paris", name:"Paris (tous aéroports)", country_code:"FR", type:"city" },
];

// ─────────────────────────────────────────────────────────
// MOCK API FUNCTIONS — Remplace appels Duffel
// ─────────────────────────────────────────────────────────

function generateMockRef() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

async function mockSearchLocations(q: string) {
  await new Promise(r => setTimeout(r, 150));
  const query = q.toLowerCase();
  return MOCK_LOCATIONS_DB.filter(loc =>
    loc.city_name.toLowerCase().includes(query) ||
    loc.iata_code.toLowerCase().includes(query) ||
    loc.name.toLowerCase().includes(query)
  ).slice(0, 8);
}

type FlightSearchParams = { originIata?: string; destinationIata?: string; departDate?: string; returnDate?: string; passengers?: number; cabinClass?: string };
async function mockSearchFlights(params: FlightSearchParams) {
  const { originIata, destinationIata, departDate, returnDate, passengers, cabinClass } = params || {};
  await new Promise(r => setTimeout(r, 900));

  // Filtre par origine/destination si renseigné
  let results = MOCK_FLIGHTS_DB.filter(f => {
    const seg = f.slices?.[0]?.segments?.[0];
    if (!seg) return false;
    const matchOrigin = !originIata || seg.origin.iata_code.toLowerCase() === originIata.toLowerCase();
    const matchDest = !destinationIata || seg.destination.iata_code.toLowerCase() === destinationIata.toLowerCase();
    return matchOrigin && matchDest;
  });

  // Si aucun résultat exact, retourner tous les vols au départ de DSS comme fallback
  if (results.length === 0) {
    results = MOCK_FLIGHTS_DB.filter(f => {
      const seg = f.slices?.[0]?.segments?.[0];
      return seg?.origin.iata_code === 'DSS';
    });
  }

  // Adapter les dates aux paramètres de recherche
  return results.slice(0, 10).map(f => {
    const seg = f.slices[0].segments[0];
    const baseDate = departDate || new Date().toISOString().split('T')[0];
    const depTime = seg.departing_at.substring(11);
    const arrTime = seg.arriving_at.substring(11);
    // Ajuster les prix selon la classe
    const baseAmount = parseFloat(f.total_amount);
    const classMultipliers: Record<string, number> = { economy: 0.6, business: 1.0, first: 1.8 };
    const adjustedAmount = Math.round(baseAmount * (classMultipliers[cabinClass || 'business'] || 1.0));

    return {
      ...f,
      total_amount: String(adjustedAmount),
      slices: [{
        ...f.slices[0],
        segments: [{
          ...seg,
          departing_at: `${baseDate}T${depTime}`,
          arriving_at: `${baseDate}T${arrTime}`,
        }]
      }]
    };
  });
}

type BookFlightParams = { offerId: string; passengers?: number; employeeData: any };
async function mockBookFlight(params: BookFlightParams) {
  const { offerId, passengers, employeeData } = params || {};
  await new Promise(r => setTimeout(r, 1200));
  const ref = generateMockRef();
  return {
    id: `ORD-${Date.now()}-${Math.random().toString(36).substring(2,6).toUpperCase()}`,
    booking_reference: ref,
    status: 'confirmed',
    passengers: [{ name: `${employeeData.firstName} ${employeeData.lastName}` }],
    created_at: new Date().toISOString(),
  };
}

async function mockGetOrder(orderId: string) {
  await new Promise(r => setTimeout(r, 600));
  return {
    id: orderId,
    status: 'confirmed',
    created_at: new Date().toISOString(),
    passengers: [{ given_name: 'Passager', family_name: 'MODEC' }],
    slices: [],
    mock: true,
    note: 'Données simulées — pas de connexion Duffel'
  };
}

async function mockCancelOrder(orderId: string) {
  await new Promise(r => setTimeout(r, 800));
  return true;
}

// ─────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────
// (identiques à l'original, juste suppression des imports TypeScript pour JSX)

// ─────────────────────────────────────────────────────────
// MOCK DATA GENERATOR — inchangé
// ─────────────────────────────────────────────────────────
const FIRST_NAMES = ['Amadou','Ibrahima','Mariama','Fatou','Oumar','Abdoulaye','Rokhaya','Cheikh','Aïssatou','Mamadou','Pierre','Jean-Marc','Sophie','Carlos','Kofi','Yuki','Ahmed','Sandra','Luc','Binta','Serge','Modou','Awa','Moussa','Alioune','Ndéye','Babacar','Khadija','Omar','Pape','Thierno','Marième','Samba','Coumba','Massamba','Astou','Cheikhou','Ramatoulaye','El Hadj','Aminata'];
const LAST_NAMES  = ['Diallo','Sow','Barry','Balde','Camara','Sylla','Diop','Fall','Ndiaye','Traoré','Dupont','Moreau','Legrand','Rodriguez','Mensah','Tanaka','Hassan','Meyer','Bernard','Konaté','Gaye','Mbaye','Thiam','Ndour','Faye','Cissé','Ly','Diouf','Kane','Guèye','Touré','Sarr','Diagne','Ba','Mboup','Dème','Bodian','Badji','Mané','Diatta'];
const DEPTS       = ['Production','Maintenance','HSE','Operations','Instrumentation','Electrical','Mechanical','Process','Safety','Inspection'];
const BASES       = ['Dakar','Paris','Abidjan','Conakry','Lagos','Accra','Casablanca','London','Houston','Dubai','Singapore','Libreville'];
const ROLES = ['engineer','technician','supervisor','manager'];
const ROLE_LBL: Record<string,string> = { engineer:'Ingénieur', technician:'Technicien', supervisor:'Superviseur', manager:'Manager' };
const ROLE_CLASS: Record<string,string> = { engineer:'business', supervisor:'business', manager:'business', technician:'economy' };
const ROLE_HOTEL: Record<string,string> = { manager:'5star', engineer:'5star', supervisor:'4star', technician:'4star' };
const ROLE_PERDIEM: Record<string,number> = { manager:150, engineer:100, supervisor:120, technician:75 };
const CLASS_LBL: Record<string,string> = { business:'Business', economy:'Économique', first:'Première' };

function mkEmp(i: number) {
  const role = ROLES[i % 4];
  const team = i < 20 ? 'A' : 'B';
  return {
    id: `EMP${String(i+1).padStart(3,'0')}`,
    matricule: `MOD-${2000+i+1}`,
    firstName: FIRST_NAMES[i % FIRST_NAMES.length],
    lastName:  LAST_NAMES[i % LAST_NAMES.length],
    role, department: DEPTS[i % DEPTS.length],
    nationality: ['Sénégalaise','Française','Ivoirienne','Guinéenne','Ghanéenne','Japonaise','Marocaine','Américaine','Britannique','Émiratie'][i%10],
    passportNumber: `P${String(100000+i*7)}`,
    passportExpiry: i%5===0 ? '2025-09-15' : i%7===0 ? '2025-12-01' : `20${27+(i%3)}-${String((i%12)+1).padStart(2,'0')}-${String((i%28)+1).padStart(2,'0')}`,
    email: `emp${i+1}@modec-intl.com`,
    phone: `+221 77 ${String(100+i*17).padStart(3,'0')} ${String(10+i*7).padStart(2,'0')} ${String(20+i*3).padStart(2,'0')}`,
    status: team === 'A' ? (i < 18 ? 'offshore' : 'transit') : (i < 36 ? 'onshore' : 'leave'),
    team, homeBase: BASES[i % BASES.length],
    medicalCertExpiry: i%6===0 ? '2025-10-01' : `2026-${String((i%12)+1).padStart(2,'0')}-15`,
    huetCertExpiry:    i%8===0 ? '2025-11-01' : `2026-${String((i%12)+1).padStart(2,'0')}-01`,
    bosietExpiry:      i%10===0? '2025-08-01' : `2026-${String((i%12)+1).padStart(2,'0')}-20`,
    visaExpiry:        i%9===0 ? '2025-09-01' : `2026-${String((i%12)+1).padStart(2,'0')}-15`,
    bookingClass: ROLE_CLASS[role],
    hotelCategory: ROLE_HOTEL[role],
    perDiem: ROLE_PERDIEM[role],
    embarkDate: '2026-01-28',
    scheduledDisembark: '2026-02-25',
  };
}

const ALL_EMP = Array.from({ length: 40 }, (_, i) => mkEmp(i));

// ─────────────────────────────────────────────────────────
// ROTATION DATA — Synchronisation crew change 28 jours
// ─────────────────────────────────────────────────────────
// Cycle 47 : Équipe A embarquée le 28 Jan → débarquement 25 Fév (28j)
// Timeline crew change Cycle 47 :
//   J-5  (20 Fév) : Réserver vols Éq.B (domicile → Dakar) + hôtels Dakar
//   J-3  (22 Fév) : Éq.B arrive à Dakar, check-in hôtels
//   J-2  (23 Fév) : Éq.B en hôtel à Dakar, repos
//   J-1  (24 Fév) : Hélico Dakar→FPSO à 08h00 pour Éq.B
//        (24 Fév) : Réserver hôtels Dakar pour Éq.A (arrivée 25 Fév soir)
//   J0   (25 Fév) : CREW CHANGE 08h00 → Éq.A débarque, Éq.B prend le quart
//        (25 Fév) : Éq.A hélitreuillée vers Dakar, check-in hôtel, repos
//   J+1  (26 Fév) : Éq.A vols retour domicile (selon dispo)

const ROT_CURRENT = {
  id:'ROT-C47', cycle:47, teamOffshore:'A', teamOnshore:'B',
  startDate:'2026-01-28', crewChangeDate:'2026-02-25',
  vessel:'FPSO MODEC VENTURE II', location:'Bloc AGC — Atlantique Sud',
  status:'active', daysTotal:28, daysElapsed:23, daysRemaining:5,
  // Dates clés synchronisées
  mobilizationDate:'2026-02-20',   // J-5 : début mobilisation Éq.B
  teamBFlightDate:'2026-02-22',    // J-3 : Éq.B arrive Dakar
  teamBHotelCheckin:'2026-02-22',  // J-3 : check-in hôtel Éq.B
  teamBHotelCheckout:'2026-02-24', // J-1 : check-out (héli matin)
  helicopterDate:'2026-02-24',     // J-1 : héli Dakar→FPSO à 08h00
  teamAHotelCheckin:'2026-02-25',  // J0  : Éq.A arrive, check-in hôtel
  teamAHotelCheckout:'2026-02-26', // J+1 : check-out Éq.A
  teamAFlightDate:'2026-02-26',    // J+1 : vols retour Éq.A
  bkg:{
    inboundFlights:true,    // ✓ Vols Éq.B → Dakar (réservés)
    inboundHotel:true,      // ✓ Hôtels Dakar Éq.B (réservés)
    inboundTransfer:false,  // ✗ Transferts aéro→hôtel Éq.B
    helicopter:true,        // ✓ Héli Dakar→FPSO Éq.B
    outboundHotel:true,     // ✓ Hôtels Dakar Éq.A (réservés)
    outboundFlights:false,  // ✗ Vols retour Éq.A non réservés ← URGENT
    outboundTransfer:false, // ✗ Transferts hôtel→aéro Éq.A
  }
};

// Cycle 48 : Équipe B embarque le 25 Fév → débarquement 25 Mar
// Timeline crew change Cycle 48 :
//   J-5  (20 Mar) : Réserver vols Éq.A (domicile → Dakar) + hôtels
//   J-3  (22 Mar) : Éq.A arrive à Dakar
//   J-1  (24 Mar) : Héli Dakar→FPSO pour Éq.A
//   J0   (25 Mar) : CREW CHANGE → Éq.B débarque, repos Dakar, vols domicile
const ROT_NEXT = {
  id:'ROT-C48', cycle:48, teamOffshore:'B', teamOnshore:'A',
  startDate:'2026-02-25', crewChangeDate:'2026-03-25',
  vessel:'FPSO MODEC VENTURE II', location:'Bloc AGC — Atlantique Sud',
  status:'upcoming', daysTotal:28, daysElapsed:0, daysRemaining:28,
  mobilizationDate:'2026-03-20',
  teamBFlightDate:'2026-03-22',
  teamBHotelCheckin:'2026-03-22',
  teamBHotelCheckout:'2026-03-24',
  helicopterDate:'2026-03-24',
  teamAHotelCheckin:'2026-03-25',
  teamAHotelCheckout:'2026-03-26',
  teamAFlightDate:'2026-03-26',
  bkg:{
    inboundFlights:false,
    inboundHotel:false,
    inboundTransfer:false,
    helicopter:false,
    outboundHotel:false,
    outboundFlights:false,
    outboundTransfer:false,
  }
};

const ALERTS = [
  { id:'ALT-001', type:'critical', message:'Vols retour Équipe A non réservés — Crew change le 25 Fév (J-5). Réserver immédiatement.', days:5, action:'Réserver vols' },
  { id:'ALT-002', type:'critical', message:'Hôtels Dakar pour Équipe A non réservés (check-in 25 Fév soir, check-out 26 Fév).', days:5, action:'Réserver hôtels' },
  { id:'ALT-003', type:'critical', message:'Transferts aéroport→hôtel Équipe B non organisés (arrivée DSS 22 Fév).', days:2, action:'Organiser' },
  { id:'ALT-004', type:'critical', message:'Transferts hôtel→aéroport Équipe A non organisés (départ 26 Fév matin).', days:6, action:'Organiser' },
  { id:'ALT-005', type:'warning',  message:'Passeport de Amadou Diallo expire dans 45 jours — renouvellement urgent.', days:45, action:'Contacter RH' },
  { id:'ALT-006', type:'info',     message:'Équipe B (20 membres) : vols et hôtels Dakar confirmés. Hélico 24 Fév 08h00 OK.' },
  { id:'ALT-007', type:'info',     message:'Cycle 48 démarre le 25 Fév. Planifier mobilisation Équipe A dès J-10 (15 Mar).' },
];

// ─────────────────────────────────────────────────────────
// UTILITY — inchangé
// ─────────────────────────────────────────────────────────
function getDays(d: string | Date) { return Math.round((new Date(d).getTime() - Date.now()) / 86400000); }
function fmtAmt(n: number, currency = 'FCFA') { return n.toLocaleString('fr-FR') + ' ' + currency; }
function fmtDate(s?: string | null) { if (!s) return '—'; return new Date(s).toLocaleDateString('fr-FR', { day:'2-digit', month:'short', year:'numeric' }); }
function newId(prefix: string, arr: any[]) { return `${prefix}${String(arr.length + 1).padStart(3,'0')}`; }
function sliceInfo(offer: any) {
  const sl = offer.slices?.[0]; if (!sl) return null;
  const seg = sl.segments?.[0];
  return {
    dep: seg?.departing_at?.substring(11,16) ?? '--:--',
    arr: seg?.arriving_at?.substring(11,16) ?? '--:--',
    airline: seg?.operating_carrier?.name ?? offer.owner?.name ?? '—',
    flightNo: `${seg?.operating_carrier?.iata_code ?? ''}${seg?.operating_carrier_flight_number ?? ''}`,
    logo: seg?.operating_carrier?.logo_symbol_url ?? offer.owner?.logo_symbol_url,
    stops: (sl.segments?.length ?? 1) - 1,
    duration: sl.duration?.replace('PT','').toLowerCase() ?? '—',
    originCode: sl.segments?.[0]?.origin?.iata_code ?? '',
    destCode: sl.segments?.[sl.segments.length-1]?.destination?.iata_code ?? '',
  };
}

// ─────────────────────────────────────────────────────────
// SMALL UI COMPONENTS — inchangés
// ─────────────────────────────────────────────────────────

function Badge({ children, variant = 'default' }: { children: React.ReactNode; variant?: string }) {
  const s: Record<string,string> = {
    default:'bg-slate-100 text-slate-700', success:'bg-emerald-100 text-emerald-700',
    warning:'bg-amber-100 text-amber-800', danger:'bg-red-100 text-red-700',
    info:'bg-blue-100 text-blue-700', ghost:'bg-white/20 text-white border border-white/30',
    navy:'bg-[#003087]/10 text-[#003087]', purple:'bg-purple-100 text-purple-700',
    gray:'bg-slate-100 text-slate-600',
  };
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${s[variant]}`}>{children}</span>;
}

function Avatar({ firstName, lastName, team, size = 36 }: { firstName: string; lastName: string; team?: string; size?: number }) {
  const bg = team === 'A' ? '#003087' : '#059669';
  return (
    <div style={{ width:size, height:size, background:bg, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:size/2.8, fontWeight:700, flexShrink:0 }}>
      {firstName?.[0] || ''}{lastName?.[0] || ''}
    </div>
  );
}

function PulsingDot({ color = '#f59e0b' }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: color }} />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ background: color }} />
    </span>
  );
}

function Spinner({ size = 16, color = '#fff' }) {
  return (
    <div style={{ width:size, height:size, border:`2px solid ${color}30`, borderTopColor:color, borderRadius:'50%', animation:'spin 0.7s linear infinite', flexShrink:0 }} />
  );
}

// ─────────────────────────────────────────────────────────
// LOCATION AUTOCOMPLETE FIELD — utilise mock au lieu de l'API
// ─────────────────────────────────────────────────────────

function LocationField({ label, value, code, placeholder, onChange, inputId }: { label: string; value: string; code?: string; placeholder?: string; onChange: (v:string, c:string)=>void; inputId?: string }) {
  const [sugs, setSugs] = useState<Array<{ iata_code: string; city_name: string; name: string; country_code: string; type: string }>>([]);
  const timer = useRef<number | undefined>(undefined);

  function handleInput(v: string) {
    onChange(v, '');
    if (timer.current) clearTimeout(timer.current);
    if (v.trim().length < 2) { setSugs([]); return; }
    timer.current = window.setTimeout(async () => {
      const r = await mockSearchLocations(v);  // ← mock
      setSugs(r);
    }, 280);
  }

  function select(s: { iata_code: string; city_name: string; name: string; country_code: string; type: string }) {
    onChange(`${s.city_name} (${s.iata_code})`, s.iata_code);
    setSugs([]);
  }

  return (
    <div className="relative">
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
      <input
        id={inputId}
        type="text"
        value={value}
        onChange={e => handleInput(e.target.value)}
        placeholder={placeholder || 'Ex: Dakar, Paris…'}
        autoComplete="off"
        className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087] transition-all ${code ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200'}`}
      />
      <AnimatePresence>
          {sugs.length > 0 && (
          <motion.div
            initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }}
            className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden max-h-52 overflow-y-auto"
          >
            {sugs.map((s, i) => (
              <div key={i} onMouseDown={e => { e.preventDefault(); select(s); }}
                className="px-3 py-2.5 hover:bg-[#003087]/5 cursor-pointer border-b border-slate-100 last:border-0 flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#003087]/10 flex items-center justify-center text-[#003087] text-xs font-bold font-mono flex-shrink-0">{s.iata_code}</div>
                <div>
                  <p className="text-sm font-semibold">{s.city_name}</p>
                  <p className="text-xs text-slate-400">{s.type === 'city' ? 'Tous les aéroports' : s.name} · {s.country_code}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// MODAL WRAPPER — inchangé
// ─────────────────────────────────────────────────────────
function Modal({ children, onClose, maxW = 'max-w-2xl' }: { children: React.ReactNode; onClose: () => void; maxW?: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backdropFilter:'blur(6px)', background:'rgba(15,23,42,0.6)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <motion.div initial={{ opacity:0, scale:0.95, y:16 }} animate={{ opacity:1, scale:1, y:0 }} exit={{ opacity:0, scale:0.95, y:16 }}
        className={`bg-white rounded-3xl shadow-2xl w-full ${maxW} max-h-[92vh] overflow-y-auto`}>
        {children}
      </motion.div>
    </div>
  );
}

function ModalHeader({ title, sub, onClose }: { title: string; sub?: string; onClose: () => void }) {
  return (
    <div className="bg-gradient-to-r from-[#003087] to-[#0055cc] px-6 py-5 rounded-t-3xl text-white flex items-start justify-between">
      <div>
        <p className="text-lg font-bold">{title}</p>
        {sub && <p className="text-sm opacity-75 mt-0.5">{sub}</p>}
      </div>
      <button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-xl transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// E-TICKET DOWNLOAD — NOUVEAU (ajout seulement)
// ─────────────────────────────────────────────────────────
function downloadETicket(booking: any, employee: any) {
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>E-Ticket ${booking.duffelRef || booking.id}</title>
<style>
  body{font-family:Arial,sans-serif;background:#f0f4f8;margin:0;padding:20px}
  .ticket{max-width:680px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.15)}
  .header{background:linear-gradient(135deg,#003087,#0055cc);padding:28px 32px;color:#fff}
  .airline-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
  .airline-name{font-size:22px;font-weight:800}
  .status-badge{background:#22c55e;color:#fff;padding:5px 14px;border-radius:20px;font-size:12px;font-weight:700}
  .route{display:flex;align-items:center;gap:20px}
  .city{text-align:center}
  .iata{font-size:42px;font-weight:900;letter-spacing:-2px}
  .city-name{font-size:13px;opacity:.8;margin-top:2px}
  .times{font-size:18px;font-weight:700;opacity:.9;margin-top:4px}
  .arrow{flex:1;text-align:center;opacity:.6;font-size:18px}
  .body{padding:28px 32px}
  .section-title{font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px}
  .info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:24px}
  .info-item label{font-size:11px;color:#94a3b8;font-weight:600;text-transform:uppercase;display:block;margin-bottom:4px}
  .info-item span{font-size:15px;font-weight:700;color:#1e293b}
  .barcode-section{background:#f8fafc;border-radius:12px;padding:20px;text-align:center;margin:20px 0;border:2px dashed #e2e8f0}
  .barcode{font-family:'Courier New',monospace;font-size:28px;letter-spacing:6px;color:#1e293b;font-weight:900}
  .ref-text{font-size:14px;color:#64748b;margin-top:8px;font-weight:600}
  .footer{background:#003087;padding:16px 32px;display:flex;justify-content:space-between;align-items:center}
  .footer-text{color:#fff;font-size:12px;opacity:.8}
  .modec-logo{color:#fff;font-size:16px;font-weight:900;opacity:.9}
  .passenger-card{background:linear-gradient(135deg,#f0f9ff,#e0f2fe);border-radius:12px;padding:16px 20px;margin-bottom:20px;border-left:4px solid #003087}
  .passenger-name{font-size:20px;font-weight:800;color:#003087}
  .passenger-role{font-size:13px;color:#3b82f6;font-weight:600;margin-top:2px}
  .divider{height:1px;background:#e2e8f0;margin:20px 0}
  .amount-row{display:flex;justify-content:space-between;align-items:center;background:#fef3c7;border-radius:10px;padding:14px 20px}
  .amount-label{font-size:13px;color:#92400e;font-weight:600}
  .amount-value{font-size:22px;font-weight:900;color:#92400e}
  @media print{body{background:#fff;padding:0}.ticket{box-shadow:none}}
</style>
</head>
<body>
<div class="ticket">
  <div class="header">
    <div class="airline-row">
      <div class="airline-name">✈ ${booking.airline || 'MODEC TRAVEL'}</div>
      <div class="status-badge">✓ CONFIRMÉ</div>
    </div>
    <div class="route">
      <div class="city">
        <div class="iata">${booking.fromCode || '---'}</div>
        <div class="city-name">${(booking.from || '').split('(')[0]}</div>
      </div>
      <div class="arrow">──────✈──────</div>
      <div class="city">
        <div class="iata">${booking.toCode || '---'}</div>
        <div class="city-name">${(booking.to || '').split('(')[0]}</div>
      </div>
    </div>
  </div>
  <div class="body">
    <div class="passenger-card">
      <div class="passenger-name">${employee.firstName.toUpperCase()} ${employee.lastName.toUpperCase()}</div>
      <div class="passenger-role">${ROLE_LBL[employee.role]} · ${employee.matricule} · Équipe ${employee.team}</div>
    </div>
    <div class="section-title">Détails de la réservation</div>
    <div class="info-grid">
      <div class="info-item"><label>Réf. billet</label><span>${booking.duffelRef || '—'}</span></div>
      <div class="info-item"><label>Order ID</label><span style="font-size:11px">${booking.orderId || '—'}</span></div>
      <div class="info-item"><label>Date voyage</label><span>${fmtDate(booking.departDate)}</span></div>
      <div class="info-item"><label>Compagnie</label><span>${booking.airline || '—'}</span></div>
      <div class="info-item"><label>N° vol</label><span>${booking.flightNo || '—'}</span></div>
      <div class="info-item"><label>Classe</label><span>${CLASS_LBL[booking.cabinClass] || '—'}</span></div>
      <div class="info-item"><label>Passeport</label><span>${employee.passportNumber}</span></div>
      <div class="info-item"><label>Nationalité</label><span>${employee.nationality}</span></div>
      <div class="info-item"><label>Émis le</label><span>${fmtDate(new Date().toISOString().split('T')[0])}</span></div>
    </div>
    <div class="divider"></div>
    <div class="barcode-section">
      <div class="barcode">||| ${booking.duffelRef || booking.id} |||</div>
      <div class="ref-text">Référence de réservation · Scanner à l'embarquement</div>
    </div>
    <div class="divider"></div>
    <div class="amount-row">
      <div class="amount-label">Montant total payé</div>
      <div class="amount-value">${fmtAmt(booking.amount || 0, booking.currency)}</div>
    </div>
  </div>
  <div class="footer">
    <div class="footer-text">MODEC International · Eazy-Visa Travel Management</div>
    <div class="modec-logo">⚓ MODEC</div>
  </div>
</div>
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `e-ticket-${booking.duffelRef || booking.id}-${employee.lastName}.html`;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadHotelVoucher(booking: any, employee: any) {
  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Voucher Hôtel ${booking.bookingRef}</title>
<style>body{font-family:Arial,sans-serif;background:#f0f4f8;margin:0;padding:20px}.ticket{max-width:680px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.15)}.header{background:linear-gradient(135deg,#059669,#047857);padding:28px 32px;color:#fff}.title{font-size:22px;font-weight:800;margin-bottom:8px}.sub{opacity:.8;font-size:14px}.body{padding:28px 32px}.badge{display:inline-block;background:#22c55e;color:#fff;padding:5px 14px;border-radius:20px;font-size:12px;font-weight:700;margin-bottom:20px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px}.item label{font-size:11px;color:#94a3b8;font-weight:600;text-transform:uppercase;display:block;margin-bottom:4px}.item span{font-size:14px;font-weight:700;color:#1e293b}.barcode{background:#f8fafc;border-radius:12px;padding:20px;text-align:center;border:2px dashed #e2e8f0;margin:20px 0}.code{font-family:'Courier New',monospace;font-size:28px;letter-spacing:6px;color:#1e293b;font-weight:900}.footer{background:#059669;padding:16px 32px;display:flex;justify-content:space-between;color:#fff;font-size:12px;font-weight:700}.amount{background:#fef3c7;border-radius:10px;padding:14px 20px;display:flex;justify-content:space-between;align-items:center}.amount-label{color:#92400e;font-weight:600;font-size:13px}.amount-value{color:#92400e;font-weight:900;font-size:22px}</style>
</head><body><div class="ticket">
<div class="header"><div class="title">🏨 Voucher Hôtel</div><div class="sub">${booking.hotelName} · ${booking.hotelCity}</div></div>
<div class="body"><div class="badge">✓ RÉSERVÉ CONFIRMÉ</div>
<div style="background:#eff6ff;border-radius:12px;padding:16px 20px;margin-bottom:20px;border-left:4px solid #003087"><div style="font-size:20px;font-weight:800;color:#003087">${employee.firstName.toUpperCase()} ${employee.lastName.toUpperCase()}</div><div style="font-size:13px;color:#3b82f6;font-weight:600;margin-top:2px">${ROLE_LBL[employee.role]} · ${employee.matricule} · Équipe ${employee.team}</div></div>
<div class="grid">
<div class="item"><label>Référence</label><span>${booking.bookingRef || '—'}</span></div>
<div class="item"><label>Order ID</label><span style="font-size:11px">${booking.orderId || '—'}</span></div>
<div class="item"><label>Hôtel</label><span>${booking.hotelName}</span></div>
<div class="item"><label>Catégorie</label><span>${'⭐'.repeat(booking.hotelStars || 4)}</span></div>
<div class="item"><label>Type de chambre</label><span>${booking.roomType}</span></div>
<div class="item"><label>Petit-déjeuner</label><span>${booking.breakfast ? 'Inclus' : 'Non inclus'}</span></div>
<div class="item"><label>Check-in</label><span>${fmtDate(booking.checkin)}</span></div>
<div class="item"><label>Check-out</label><span>${fmtDate(booking.checkout)}</span></div>
<div class="item"><label>Durée</label><span>${booking.nights} nuit(s)</span></div>
<div class="item"><label>Passeport</label><span>${employee.passportNumber}</span></div>
<div class="item"><label>Émis le</label><span>${fmtDate(new Date().toISOString().split('T')[0])}</span></div>
</div>
<div class="barcode"><div class="code">||| ${booking.bookingRef || booking.id} |||</div><div style="font-size:12px;color:#64748b;margin-top:8px">Référence à présenter à l'hôtel</div></div>
<div class="amount"><div class="amount-label">Montant total</div><div class="amount-value">${fmtAmt(booking.amount, booking.currency)}</div></div>
</div><div class="footer"><span>MODEC International · Eazy-Visa Travel Management</span><span>⚓ MODEC</span></div>
</div></body></html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `voucher-hotel-${booking.bookingRef}-${employee.lastName}.html`; a.click();
  URL.revokeObjectURL(url);
}

function downloadCarVoucher(booking: any, employee: any) {
  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Voucher Véhicule ${booking.bookingRef}</title>
<style>body{font-family:Arial,sans-serif;background:#f0f4f8;margin:0;padding:20px}.ticket{max-width:680px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.15)}.header{background:linear-gradient(135deg,#d97706,#b45309);padding:28px 32px;color:#fff}.title{font-size:22px;font-weight:800;margin-bottom:8px}.sub{opacity:.8;font-size:14px}.body{padding:28px 32px}.badge{display:inline-block;background:#22c55e;color:#fff;padding:5px 14px;border-radius:20px;font-size:12px;font-weight:700;margin-bottom:20px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px}.item label{font-size:11px;color:#94a3b8;font-weight:600;text-transform:uppercase;display:block;margin-bottom:4px}.item span{font-size:14px;font-weight:700;color:#1e293b}.barcode{background:#f8fafc;border-radius:12px;padding:20px;text-align:center;border:2px dashed #e2e8f0;margin:20px 0}.code{font-family:'Courier New',monospace;font-size:28px;letter-spacing:6px;color:#1e293b;font-weight:900}.footer{background:#d97706;padding:16px 32px;display:flex;justify-content:space-between;color:#fff;font-size:12px;font-weight:700}.amount{background:#fef3c7;border-radius:10px;padding:14px 20px;display:flex;justify-content:space-between;align-items:center}.amount-label{color:#92400e;font-weight:600;font-size:13px}.amount-value{color:#92400e;font-weight:900;font-size:22px}</style>
</head><body><div class="ticket">
<div class="header"><div class="title">🚗 Voucher Location Véhicule</div><div class="sub">${booking.carModel} · ${booking.carCategory} · ${booking.carCity}</div></div>
<div class="body"><div class="badge">✓ RÉSERVÉ CONFIRMÉ</div>
<div style="background:#eff6ff;border-radius:12px;padding:16px 20px;margin-bottom:20px;border-left:4px solid #003087"><div style="font-size:20px;font-weight:800;color:#003087">${employee.firstName.toUpperCase()} ${employee.lastName.toUpperCase()}</div><div style="font-size:13px;color:#3b82f6;font-weight:600;margin-top:2px">${ROLE_LBL[employee.role]} · ${employee.matricule} · Équipe ${employee.team}</div></div>
<div class="grid">
<div class="item"><label>Référence</label><span>${booking.bookingRef || '—'}</span></div>
<div class="item"><label>Order ID</label><span style="font-size:11px">${booking.orderId || '—'}</span></div>
<div class="item"><label>Véhicule</label><span>${booking.carModel}</span></div>
<div class="item"><label>Catégorie</label><span>${booking.carCategory}</span></div>
<div class="item"><label>Loueur</label><span>${booking.carCompany}</span></div>
<div class="item"><label>Chauffeur</label><span>${booking.withDriver ? 'Inclus' : 'Non inclus'}</span></div>
<div class="item"><label>Point de retrait</label><span>${booking.pickupLocation}</span></div>
<div class="item"><label>Ville</label><span>${booking.carCity}</span></div>
<div class="item"><label>Date retrait</label><span>${fmtDate(booking.pickupDate)}</span></div>
<div class="item"><label>Date retour</label><span>${fmtDate(booking.returnDate)}</span></div>
<div class="item"><label>Durée</label><span>${booking.days} jour(s)</span></div>
<div class="item"><label>Passeport</label><span>${employee.passportNumber}</span></div>
</div>
<div class="barcode"><div class="code">||| ${booking.bookingRef || booking.id} |||</div><div style="font-size:12px;color:#64748b;margin-top:8px">Référence à présenter au loueur</div></div>
<div class="amount"><div class="amount-label">Montant total</div><div class="amount-value">${fmtAmt(booking.amount, booking.currency)}</div></div>
</div><div class="footer"><span>MODEC International · Eazy-Visa Travel Management</span><span>⚓ MODEC</span></div>
</div></body></html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `voucher-vehicule-${booking.bookingRef}-${employee.lastName}.html`; a.click();
  URL.revokeObjectURL(url);
}

// ─────────────────────────────────────────────────────────
// EMPLOYEE FORM MODAL — inchangé
// ─────────────────────────────────────────────────────────
const EMPTY_EMP = { firstName:'', lastName:'', role:'engineer', department:'Production', nationality:'Sénégalaise', passportNumber:'', passportExpiry:'', email:'', phone:'', team:'A', homeBase:'Dakar', status:'onshore', embarkDate:'', scheduledDisembark:'', medicalCertExpiry:'', huetCertExpiry:'', bosietExpiry:'', visaExpiry:'' };

function EmployeeFormModal({ initial, onSave, onClose, allEmployees }: { initial?: any; onSave: (e:any)=>void; onClose: ()=>void; allEmployees: any[] }) {
  const [form, setForm] = useState<any>(initial ?? EMPTY_EMP);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const isEdit = !!initial;

  function upd(k: string, v: any) {
    setForm((p: any) => ({
      ...p, [k]: v,
      bookingClass: k === 'role' ? ROLE_CLASS[v] : p.bookingClass,
      hotelCategory: k === 'role' ? ROLE_HOTEL[v] : p.hotelCategory,
      perDiem: k === 'role' ? ROLE_PERDIEM[v] : p.perDiem,
    }));
  }

  function validate() {
    const e: Record<string,string> = {};
    if (!form.firstName?.trim()) e.firstName = 'Requis';
    if (!form.lastName?.trim()) e.lastName = 'Requis';
    if (!form.email?.trim() || !form.email.includes('@')) e.email = 'Email invalide';
    if (!form.passportNumber?.trim()) e.passportNumber = 'Requis';
    if (!form.passportExpiry) e.passportExpiry = 'Requis';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSave() {
    if (!validate()) return;
    const id = isEdit ? form.id : newId('EMP', allEmployees);
    const matricule = isEdit ? form.matricule : `MOD-${2000 + allEmployees.length + 1}`;
    onSave({ ...form, id, matricule, bookingClass: ROLE_CLASS[form.role], hotelCategory: ROLE_HOTEL[form.role], perDiem: ROLE_PERDIEM[form.role] });
  }

  function Field({ label, name, type='text', opts }: { label: string; name: string; type?: string; opts?: any[] }) {
    return (
      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
        {opts
          ? <select value={(form[name]) || ''} onChange={e => upd(name, e.target.value)}
              className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]">
              {opts.map((o: any) => typeof o === 'string'
                ? <option key={o} value={o}>{o}</option>
                : <option key={o.v} value={o.v}>{o.l}</option>)}
            </select>
          : <input type={type} value={(form[name]) || ''} onChange={e => upd(name, e.target.value)}
              className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087] transition-all ${errors[name] ? 'border-red-400' : 'border-slate-200'}`} />}
        {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
      </div>
    );
  }

  return (
    <Modal onClose={onClose} maxW="max-w-3xl">
      <ModalHeader title={isEdit ? 'Modifier collaborateur' : 'Nouveau collaborateur'} sub={isEdit ? `${initial.firstName} ${initial.lastName} — ${initial.matricule}` : 'Ajouter un nouveau membre MODEC'} onClose={onClose} />
      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Prénom" name="firstName" />
          <Field label="Nom" name="lastName" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Field label="Rôle" name="role" opts={ROLES.map(r => ({ v:r, l:ROLE_LBL[r] }))} />
          <Field label="Département" name="department" opts={DEPTS} />
          <Field label="Équipe" name="team" opts={[{v:'A',l:'Équipe A'},{v:'B',l:'Équipe B'}]} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Email professionnel" name="email" type="email" />
          <Field label="Téléphone" name="phone" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Nationalité" name="nationality" />
          <Field label="Base domicile" name="homeBase" opts={BASES} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="N° Passeport" name="passportNumber" />
          <Field label="Expiry passeport" name="passportExpiry" type="date" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Field label="Certif. médical" name="medicalCertExpiry" type="date" />
          <Field label="HUET expiry" name="huetCertExpiry" type="date" />
          <Field label="Visa expiry" name="visaExpiry" type="date" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Embarquement" name="embarkDate" type="date" />
          <Field label="Désembarquement prévu" name="scheduledDisembark" type="date" />
        </div>
        <Field label="Statut" name="status" opts={[{v:'offshore',l:'En mer'},{v:'onshore',l:'Au repos'},{v:'transit',l:'Transit'},{v:'leave',l:'Congé'}]} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-800">
          <strong>Politique voyage auto-calculée :</strong> Classe vol → <strong>{CLASS_LBL[ROLE_CLASS[form.role ?? 'engineer']]}</strong> · Hôtel → <strong>{ROLE_HOTEL[form.role ?? 'engineer']}</strong> · Per diem → <strong>{ROLE_PERDIEM[form.role ?? 'engineer']} USD/j</strong>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50 transition-colors">Annuler</button>
          <button onClick={handleSave} className="px-6 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] transition-colors">
            {isEdit ? 'Enregistrer les modifications' : 'Créer collaborateur'}
          </button>
        </div>
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────
// DELETE CONFIRM MODAL — inchangé
// ─────────────────────────────────────────────────────────
function DeleteModal({ employee, onConfirm, onClose }: { employee: any; onConfirm: () => void; onClose: () => void }) {
  return (
    <Modal onClose={onClose} maxW="max-w-sm">
      <div className="p-6 text-center">
        <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🗑</div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">Supprimer ce collaborateur ?</h3>
        <p className="text-sm text-slate-500 mb-5">Cette action est <strong>irréversible</strong>.</p>
        <div className="bg-slate-50 rounded-xl p-3 mb-5 flex items-center gap-3">
          <Avatar firstName={employee.firstName} lastName={employee.lastName} team={employee.team} size={36} />
          <div className="text-left">
            <p className="font-semibold text-slate-900">{employee.firstName} {employee.lastName}</p>
            <p className="text-xs text-slate-400">{employee.matricule} · {ROLE_LBL[employee.role]}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50">Annuler</button>
          <button onClick={onConfirm} className="flex-1 py-2.5 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700">Supprimer</button>
        </div>
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────
// INDIVIDUAL BOOKING MODAL — même UX, mock au lieu de Duffel
// ─────────────────────────────────────────────────────────
function IndividualBookingModal({ employee, onClose, onBooked }: { employee: any; onClose: () => void; onBooked: (b:any) => void }) {
  const [step, setStep] = useState(1);
  const [tripType, setTripType] = useState('one_way');
  const [origin, setOrigin] = useState('');
  const [originCode, setOriginCode] = useState('');
  const [destination, setDestination] = useState('');
  const [destinationCode, setDestinationCode] = useState('');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState(employee.bookingClass);
  const [searching, setSearching] = useState(false);
  const [offers, setOffers] = useState<any[]>([]);
  const [selectedOffer, setSelectedOffer] = useState<any | null>(null);
  const [booking, setBooking] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  async function handleSearch() {
    if (!originCode || !destinationCode) { setError('Sélectionnez les villes dans les suggestions'); return; }
    if (!departDate) { setError('Date de départ requise'); return; }
    setError(''); setSearching(true);
    const res = await mockSearchFlights({ originIata:originCode, destinationIata:destinationCode, departDate, returnDate: tripType==='round_trip' ? returnDate : undefined, passengers, cabinClass });
    setSearching(false);
    if (res && res.length > 0) { setOffers(res.slice(0, 10)); setStep(2); }
    else setError('Aucun vol trouvé. Essayez d\'autres dates ou aéroports.');
  }

  async function handleBook() {
    if (!selectedOffer) { setError('Sélectionnez un vol'); return; }
    setBooking(true); setError('');
    const res = await mockBookFlight({ offerId: selectedOffer.id, passengers, employeeData: employee });
    setBooking(false);
    if (res) {
      const sl = sliceInfo(selectedOffer);
      const bkg = {
        id: res.id || `BKG-${Date.now()}`, eid: employee.id,
        name: `${employee.firstName} ${employee.lastName}`,
        role: employee.role, team: employee.team,
        type: 'flight', status: 'confirmed',
        airline: sl?.airline, flightNo: sl?.flightNo,
        from: origin, to: destination,
        fromCode: sl?.originCode, toCode: sl?.destCode,
        departDate, cabinClass,
        amount: Math.round(parseFloat(selectedOffer.total_amount || '0')),
        currency: selectedOffer.total_currency || 'XOF',
        offerId: selectedOffer.id, orderId: res.id,
        duffelRef: res.booking_reference,
        bookedAt: today,
      };
      setResult(bkg); onBooked(bkg); setStep(3);
    } else setError('Erreur lors de la réservation.');
  }

  const STEPS = ['Recherche','Sélection vol','Confirmation'];

  return (
    <Modal onClose={onClose} maxW="max-w-2xl">
      <ModalHeader
        title={`Réservation vol — ${employee.firstName} ${employee.lastName}`}
        sub={`${employee.matricule} · ${ROLE_LBL[employee.role]} · Classe politique : ${CLASS_LBL[employee.bookingClass]}`}
        onClose={onClose}
      />
      <div className="px-6 pt-4 pb-2 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step > i+1 ? 'bg-emerald-500 text-white' : step === i+1 ? 'bg-[#003087] text-white' : 'bg-slate-100 text-slate-400'}`}>
                {step > i+1 ? '✓' : i+1}
              </div>
              <span className="text-[10px] text-slate-500 whitespace-nowrap">{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-2 mb-4 ${step > i+1 ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>

      <div className="px-6 pb-6">
        {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>}

        {step === 1 && (
          <div className="space-y-4">
            <div className="flex gap-2">
              {(['one_way','round_trip']).map(t => (
                <button key={t} onClick={() => setTripType(t)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border-2 transition-all ${tripType===t ? 'bg-[#003087] border-[#003087] text-white' : 'border-slate-200 text-slate-600 hover:border-[#003087]'}`}>
                  {t === 'one_way' ? '✈ Aller simple' : '↩ Aller-retour'}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <LocationField label="Départ" value={origin} code={originCode} placeholder="Ex: Dakar, Paris…" onChange={(v,c) => { setOrigin(v); setOriginCode(c); }} />
              <LocationField label="Arrivée" value={destination} code={destinationCode} placeholder="Ex: Casablanca, Istanbul…" onChange={(v,c) => { setDestination(v); setDestinationCode(c); }} />
            </div>
            <div className={`grid gap-4 ${tripType === 'round_trip' ? 'grid-cols-4' : 'grid-cols-3'}`}>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Date aller</label>
                <input type="date" min={today} value={departDate} onChange={e => setDepartDate(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]" />
              </div>
              {tripType === 'round_trip' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Date retour</label>
                  <input type="date" min={departDate || today} value={returnDate} onChange={e => setReturnDate(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]" />
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Passagers</label>
                <select value={passengers} onChange={e => setPassengers(parseInt(e.target.value))} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]">
                  {Array.from({ length:8 },(_,i) => <option key={i+1} value={i+1}>{i+1} passager{i>0?'s':''}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Classe</label>
                <select value={cabinClass} onChange={e => setCabinClass(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]">
                  <option value="economy">Économique</option>
                  <option value="business">Business</option>
                  <option value="first">Première</option>
                </select>
              </div>
            </div>
            <button onClick={handleSearch} disabled={searching}
              className="w-full py-3 rounded-xl bg-[#003087] text-white font-semibold text-sm hover:bg-[#002266] transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
              {searching ? <><Spinner size={16} /><span>Recherche en cours…</span></> : 'Rechercher les vols disponibles'}
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-slate-700">{offers.length} vols trouvés · {origin} → {destination}</p>
              <button onClick={() => { setStep(1); setOffers([]); setSelectedOffer(null); }} className="text-xs text-slate-500 hover:text-slate-800 underline">← Modifier</button>
            </div>
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1 mb-4">
              {offers.map(offer => {
                const sl = sliceInfo(offer);
                if (!sl) return null;
                const amt = parseFloat(offer.total_amount || '0');
                return (
                  <div key={offer.id} onClick={() => setSelectedOffer(offer)}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${selectedOffer?.id === offer.id ? 'border-[#003087] bg-[#003087]/5' : 'border-slate-200 hover:border-[#003087]/50'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-[#003087]/10 flex items-center justify-center overflow-hidden">
                          <span className="text-[#003087] font-bold text-xs">{(sl.airline||'?').substring(0,2).toUpperCase()}</span>
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-sm">{sl.dep} → {sl.arr}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{sl.airline} {sl.flightNo} · {sl.duration} · {sl.stops === 0 ? 'Direct' : `${sl.stops} escale(s)`}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-black text-[#003087]">{amt > 0 ? `${Math.round(amt).toLocaleString('fr-FR')} ${offer.total_currency}` : 'Sur devis'}</p>
                        <p className="text-xs text-slate-400">{CLASS_LBL[cabinClass]}</p>
                        {selectedOffer?.id === offer.id && <p className="text-xs text-emerald-600 font-semibold">✓ Sélectionné</p>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50">← Retour</button>
              <button onClick={handleBook} disabled={!selectedOffer || booking}
                className="flex-1 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                {booking ? <><Spinner size={16} /><span>Émission du billet…</span></> : 'Émettre le billet'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && result && (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">Billet émis avec succès</h3>
            <p className="text-sm text-slate-500 mb-6">{result.airline} · {result.from} → {result.to}</p>
            <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2.5 mb-6">
              {[['Référence billet', result.duffelRef || '—'],['Order ID', result.orderId || '—'],['Compagnie', result.airline || '—'],['Classe', CLASS_LBL[result.cabinClass] || '—'],['Passager', result.name],['Date', fmtDate(result.departDate)],['Montant', fmtAmt(result.amount, result.currency)]].map(([k,v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-slate-500">{k}</span>
                  <span className="font-semibold font-mono text-xs">{v}</span>
                </div>
              ))}
            </div>
            {/* Bouton e-ticket — ajout */}
            <div className="flex gap-3">
              <button onClick={() => downloadETicket(result, employee)}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
                ⬇ Télécharger E-Ticket
              </button>
              <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] transition-colors">Fermer</button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────
// HOTEL BOOKING MODAL
// ─────────────────────────────────────────────────────────
function HotelBookingModal({ employee, onClose, onBooked }: { employee: any; onClose: () => void; onBooked: (b:any) => void }) {
  const [step, setStep] = useState(1);
  const [citySearch, setCitySearch] = useState('');
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [searching, setSearching] = useState(false);
  const [hotels, setHotels] = useState<any[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<any | null>(null);
  const [selectedRoom, setSelectedRoom] = useState('');
  const [breakfast, setBreakfast] = useState(false);
  const [booking, setBooking] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState('');
  const today = new Date().toISOString().split('T')[0];

  const nights = checkin && checkout ? Math.max(1, Math.round((+new Date(checkout) - +new Date(checkin)) / 86400000)) : 1;
  const roomPrice = selectedHotel && selectedRoom ? (selectedHotel.rooms[selectedRoom] || 0) : 0;
  const bkfPrice = breakfast && selectedHotel ? selectedHotel.breakfast_price : 0;
  const totalAmount = (roomPrice + bkfPrice) * nights;

  async function handleSearch() {
    if (!checkin || !checkout) { setError('Dates requises'); return; }
    setError(''); setSearching(true);
    const res = await mockSearchHotels({ city: citySearch, checkin, checkout });
    setSearching(false);
    setHotels(res);
    setStep(2);
  }

  async function handleBook() {
    if (!selectedHotel || !selectedRoom) { setError('Sélectionnez un hôtel et un type de chambre'); return; }
    setBooking(true); setError('');
    const res = await mockBookHotel({ hotelId: selectedHotel.id, roomType: selectedRoom, checkin, checkout, employeeData: employee });
    setBooking(false);
    if (res) {
      const bkg = {
        id: res.id, eid: employee.id,
        name: `${employee.firstName} ${employee.lastName}`,
        role: employee.role, team: employee.team,
        type: 'hotel', status: 'confirmed',
        hotelName: selectedHotel.name,
        hotelCity: selectedHotel.city,
        hotelStars: selectedHotel.stars,
        roomType: selectedRoom,
        checkin, checkout, nights,
        breakfast,
        amount: totalAmount,
        currency: selectedHotel.currency,
        bookingRef: res.booking_reference,
        orderId: res.id,
        bookedAt: today,
      };
      setResult(bkg); onBooked(bkg); setStep(3);
    } else setError('Erreur lors de la réservation hôtel.');
  }

  const STEPS = ['Recherche','Sélection hôtel','Confirmation'];

  return (
    <Modal onClose={onClose} maxW="max-w-2xl">
      <ModalHeader
        title={`Hôtel — ${employee.firstName} ${employee.lastName}`}
        sub={`${employee.matricule} · ${ROLE_LBL[employee.role]} · Politique: ${employee.hotelCategory}`}
        onClose={onClose}
      />
      <div className="px-6 pt-4 pb-2 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step > i+1 ? 'bg-emerald-500 text-white' : step === i+1 ? 'bg-[#003087] text-white' : 'bg-slate-100 text-slate-400'}`}>
                {step > i+1 ? '✓' : i+1}
              </div>
              <span className="text-[10px] text-slate-500 whitespace-nowrap">{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-2 mb-4 ${step > i+1 ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>
      <div className="px-6 pb-6">
        {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>}

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Ville / Pays</label>
              <input value={citySearch} onChange={e => setCitySearch(e.target.value)} placeholder="Ex: Dakar, Paris, Casablanca, Abidjan…"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Check-in</label>
                <input type="date" min={today} value={checkin} onChange={e => setCheckin(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Check-out</label>
                <input type="date" min={checkin || today} value={checkout} onChange={e => setCheckout(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]" />
              </div>
            </div>
            {checkin && checkout && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-800">
                <strong>{nights} nuit(s)</strong> · Politique hôtel: <strong>{employee.hotelCategory}</strong> · Per diem: <strong>{employee.perDiem} USD/j</strong>
              </div>
            )}
            <button onClick={handleSearch} disabled={searching}
              className="w-full py-3 rounded-xl bg-[#003087] text-white font-semibold text-sm hover:bg-[#002266] transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
              {searching ? <><Spinner size={16} /><span>Recherche en cours…</span></> : 'Rechercher les hôtels disponibles'}
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-slate-700">{hotels.length} hôtels trouvés · {nights} nuit(s)</p>
              <button onClick={() => { setStep(1); setHotels([]); setSelectedHotel(null); }} className="text-xs text-slate-500 hover:text-slate-800 underline">← Modifier</button>
            </div>
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1 mb-4">
              {hotels.map(hotel => (
                <div key={hotel.id} onClick={() => { setSelectedHotel(hotel); setSelectedRoom(Object.keys(hotel.rooms)[0]); }}
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${selectedHotel?.id === hotel.id ? 'border-[#003087] bg-[#003087]/5' : 'border-slate-200 hover:border-[#003087]/50'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-bold text-slate-900 text-sm">{hotel.name}</p>
                        <span className="text-xs text-amber-500">{'★'.repeat(hotel.stars)}</span>
                      </div>
                      <p className="text-xs text-slate-500">{hotel.city}, {hotel.country} · ⭐ {hotel.rating} ({hotel.reviews} avis)</p>
                      <p className="text-xs text-slate-400 mt-1">{hotel.address}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {hotel.amenities.slice(0,4).map((a: string) => (
                          <span key={a} className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">{a}</span>
                        ))}
                        {hotel.amenities.length > 4 && <span className="text-[10px] text-slate-400">+{hotel.amenities.length-4}</span>}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-lg font-black text-[#003087]">{fmtAmt(Number(Object.values(hotel.rooms)[0] || 0), hotel.currency)}</p>
                      <p className="text-xs text-slate-400">/ nuit</p>
                      {selectedHotel?.id === hotel.id && <p className="text-xs text-emerald-600 font-semibold mt-1">✓ Sélectionné</p>}
                    </div>
                  </div>
                  {selectedHotel?.id === hotel.id && (
                    <div className="mt-3 pt-3 border-t border-slate-100 space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Type de chambre</label>
                        <div className="grid grid-cols-2 gap-2">
                          {Object.entries(hotel.rooms).map(([roomType, price]) => (
                            <button key={roomType} onClick={e => { e.stopPropagation(); setSelectedRoom(roomType); }}
                              className={`text-left px-3 py-2 rounded-lg border-2 text-xs transition-all ${selectedRoom === roomType ? 'border-[#003087] bg-[#003087]/5' : 'border-slate-200 hover:border-slate-300'}`}>
                              <p className="font-semibold text-slate-800">{roomType}</p>
                              <p className="text-[#003087] font-bold">{fmtAmt(Number(price || 0), hotel.currency)}/nuit</p>
                            </button>
                          ))}
                        </div>
                      </div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={breakfast} onChange={e => setBreakfast(e.target.checked)} className="w-4 h-4 rounded accent-[#003087]" style={{width:'auto'}} />
                        <span className="text-sm font-semibold text-slate-700">Inclure le petit-déjeuner <span className="text-[#003087]">(+{fmtAmt(Number(hotel.breakfast_price || 0), hotel.currency)}/pers/nuit)</span></span>
                      </label>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {selectedHotel && selectedRoom && (
              <div className="bg-slate-50 rounded-xl px-4 py-3 mb-4">
                <div className="flex justify-between items-center">
                  <div className="text-sm text-slate-600">
                    <p><strong>{selectedRoom}</strong> · {nights} nuit(s){breakfast ? ' + PDJ' : ''}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{fmtDate(checkin)} → {fmtDate(checkout)}</p>
                  </div>
                  <span className="text-xl font-black text-[#003087]">{fmtAmt(totalAmount, selectedHotel.currency)}</span>
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50">← Retour</button>
              <button onClick={handleBook} disabled={!selectedHotel || !selectedRoom || booking}
                className="flex-1 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                {booking ? <><Spinner size={16} /><span>Réservation en cours…</span></> : 'Confirmer la réservation hôtel'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && result && (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">🏨</div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">Hôtel réservé avec succès</h3>
            <p className="text-sm text-slate-500 mb-6">{result.hotelName} · {result.hotelCity} · {nights} nuit(s)</p>
            <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2.5 mb-6">
              {[
                ['Référence', result.bookingRef || '—'],
                ['Order ID', result.orderId || '—'],
                ['Hôtel', result.hotelName],
                ['Ville', result.hotelCity],
                ['Chambre', result.roomType],
                ['Check-in', fmtDate(result.checkin)],
                ['Check-out', fmtDate(result.checkout)],
                ['Nuits', String(result.nights)],
                ['Petit-déj.', result.breakfast ? 'Inclus' : 'Non inclus'],
                ['Montant', fmtAmt(result.amount, result.currency)],
              ].map(([k,v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-slate-500">{k}</span>
                  <span className="font-semibold font-mono text-xs">{v}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => downloadHotelVoucher(result, employee)}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
                ⬇ Télécharger Voucher Hôtel
              </button>
              <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] transition-colors">Fermer</button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────
// CAR BOOKING MODAL
// ─────────────────────────────────────────────────────────
function CarBookingModal({ employee, onClose, onBooked }: { employee: any; onClose: () => void; onBooked: (b:any) => void }) {
  const [step, setStep] = useState(1);
  const [citySearch, setCitySearch] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [withDriver, setWithDriver] = useState(false);
  const [searching, setSearching] = useState(false);
  const [cars, setCars] = useState<any[]>([]);
  const [selectedCar, setSelectedCar] = useState<any | null>(null);
  const [selectedPickup, setSelectedPickup] = useState('');
  const [booking, setBooking] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState('');
  const today = new Date().toISOString().split('T')[0];

  const days = pickupDate && returnDate ? Math.max(1, Math.round((+new Date(returnDate) - +new Date(pickupDate)) / 86400000)) : 1;
  const carPrice = selectedCar ? selectedCar.price_per_day : 0;
  const driverPrice = withDriver && selectedCar?.driver_available ? selectedCar.driver_cost_per_day : 0;
  const totalAmount = (carPrice + driverPrice) * days;

  async function handleSearch() {
    if (!pickupDate || !returnDate) { setError('Dates requises'); return; }
    setError(''); setSearching(true);
    const res = await mockSearchCars({ city: citySearch, pickupDate, returnDate });
    setSearching(false);
    setCars(res);
    setStep(2);
  }

  async function handleBook() {
    if (!selectedCar) { setError('Sélectionnez un véhicule'); return; }
    setBooking(true); setError('');
    const res = await mockBookCar({ carId: selectedCar.id, pickupDate, returnDate, withDriver, employeeData: employee });
    setBooking(false);
    if (res) {
      const bkg = {
        id: res.id, eid: employee.id,
        name: `${employee.firstName} ${employee.lastName}`,
        role: employee.role, team: employee.team,
        type: 'car', status: 'confirmed',
        carModel: selectedCar.model,
        carCategory: selectedCar.category,
        carCompany: selectedCar.company,
        carCity: selectedCar.city,
        pickupLocation: selectedPickup || selectedCar.pickup_locations[0],
        withDriver,
        pickupDate, returnDate, days,
        amount: totalAmount,
        currency: selectedCar.currency,
        bookingRef: res.booking_reference,
        orderId: res.id,
        bookedAt: today,
      };
      setResult(bkg); onBooked(bkg); setStep(3);
    } else setError('Erreur lors de la réservation véhicule.');
  }

  const STEPS = ['Recherche','Sélection véhicule','Confirmation'];

  return (
    <Modal onClose={onClose} maxW="max-w-2xl">
      <ModalHeader
        title={`Véhicule — ${employee.firstName} ${employee.lastName}`}
        sub={`${employee.matricule} · ${ROLE_LBL[employee.role]}`}
        onClose={onClose}
      />
      <div className="px-6 pt-4 pb-2 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step > i+1 ? 'bg-emerald-500 text-white' : step === i+1 ? 'bg-[#003087] text-white' : 'bg-slate-100 text-slate-400'}`}>
                {step > i+1 ? '✓' : i+1}
              </div>
              <span className="text-[10px] text-slate-500 whitespace-nowrap">{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-2 mb-4 ${step > i+1 ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>
      <div className="px-6 pb-6">
        {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>}

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Ville de retrait</label>
              <input value={citySearch} onChange={e => setCitySearch(e.target.value)} placeholder="Ex: Dakar, Paris, Casablanca, Lagos…"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Date de retrait</label>
                <input type="date" min={today} value={pickupDate} onChange={e => setPickupDate(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Date de retour</label>
                <input type="date" min={pickupDate || today} value={returnDate} onChange={e => setReturnDate(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]" />
              </div>
            </div>
            <label className="flex items-center gap-3 cursor-pointer bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
              <input type="checkbox" checked={withDriver} onChange={e => setWithDriver(e.target.checked)} className="w-4 h-4 rounded accent-[#003087]" style={{width:'auto'}} />
              <div>
                <p className="text-sm font-semibold text-amber-900">Avec chauffeur</p>
                <p className="text-xs text-amber-700">Supplément variable selon le véhicule sélectionné</p>
              </div>
            </label>
            {pickupDate && returnDate && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-800">
                <strong>{days} jour(s)</strong> de location · {fmtDate(pickupDate)} → {fmtDate(returnDate)}
              </div>
            )}
            <button onClick={handleSearch} disabled={searching}
              className="w-full py-3 rounded-xl bg-[#003087] text-white font-semibold text-sm hover:bg-[#002266] transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
              {searching ? <><Spinner size={16} /><span>Recherche en cours…</span></> : 'Rechercher les véhicules disponibles'}
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-slate-700">{cars.length} véhicules disponibles · {days} jour(s)</p>
              <button onClick={() => { setStep(1); setCars([]); setSelectedCar(null); }} className="text-xs text-slate-500 hover:text-slate-800 underline">← Modifier</button>
            </div>
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1 mb-4">
              {cars.map(car => {
                const totalCar = (car.price_per_day + (withDriver && car.driver_available ? car.driver_cost_per_day : 0)) * days;
                return (
                  <div key={car.id} onClick={() => { setSelectedCar(car); setSelectedPickup(car.pickup_locations[0]); }}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${selectedCar?.id === car.id ? 'border-[#003087] bg-[#003087]/5' : 'border-slate-200 hover:border-[#003087]/50'}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-bold text-slate-900 text-sm">🚗 {car.model}</p>
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{car.category}</span>
                        </div>
                        <p className="text-xs text-slate-500">{car.company} · {car.city}, {car.country}</p>
                        <div className="flex gap-3 mt-1.5 text-xs text-slate-500">
                          <span>👥 {car.passengers} pers.</span>
                          <span>🧳 {car.bags} bags</span>
                          <span>⚙ {car.transmission}</span>
                          <span>⛽ {car.fuel}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">📍 {car.pickup_locations[0]}</p>
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {car.features.slice(0,3).map((f: string) => (
                            <span key={f} className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">{f}</span>
                          ))}
                        </div>
                        {withDriver && !car.driver_available && (
                          <p className="text-xs text-red-500 mt-1 font-semibold">⚠ Chauffeur non disponible pour ce véhicule</p>
                        )}
                        {withDriver && car.driver_available && (
                          <p className="text-xs text-emerald-600 mt-1 font-semibold">✓ Chauffeur disponible (+{fmtAmt(car.driver_cost_per_day, car.currency)}/j)</p>
                        )}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-lg font-black text-[#003087]">{fmtAmt(totalCar, car.currency)}</p>
                        <p className="text-xs text-slate-400">{days}j total</p>
                        <p className="text-xs text-slate-400">{fmtAmt(car.price_per_day, car.currency)}/j</p>
                        {selectedCar?.id === car.id && <p className="text-xs text-emerald-600 font-semibold mt-1">✓ Sélectionné</p>}
                      </div>
                    </div>
                    {selectedCar?.id === car.id && car.pickup_locations.length > 1 && (
                      <div className="mt-3 pt-3 border-t border-slate-100">
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Point de retrait</label>
                        <div className="space-y-1.5">
                          {car.pickup_locations.map((loc: string) => (
                            <label key={loc} className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="pickup" checked={selectedPickup === loc} onChange={() => setSelectedPickup(loc)} style={{width:'auto'}} />
                              <span className="text-sm text-slate-700">{loc}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {selectedCar && (
              <div className="bg-slate-50 rounded-xl px-4 py-3 mb-4">
                <div className="flex justify-between items-center">
                  <div className="text-sm text-slate-600">
                    <p><strong>{selectedCar.model}</strong> · {days}j{withDriver && selectedCar.driver_available ? ' + chauffeur' : ''}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{selectedPickup || selectedCar.pickup_locations[0]}</p>
                  </div>
                  <span className="text-xl font-black text-[#003087]">{fmtAmt(totalAmount, selectedCar.currency)}</span>
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50">← Retour</button>
              <button onClick={handleBook} disabled={!selectedCar || booking}
                className="flex-1 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                {booking ? <><Spinner size={16} /><span>Réservation en cours…</span></> : 'Confirmer la location véhicule'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && result && (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">🚗</div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">Véhicule réservé avec succès</h3>
            <p className="text-sm text-slate-500 mb-6">{result.carModel} · {result.carCity} · {days} jour(s)</p>
            <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2.5 mb-6">
              {[
                ['Référence', result.bookingRef || '—'],
                ['Order ID', result.orderId || '—'],
                ['Véhicule', result.carModel],
                ['Catégorie', result.carCategory],
                ['Loueur', result.carCompany],
                ['Retrait', result.pickupLocation],
                ['Date retrait', fmtDate(result.pickupDate)],
                ['Date retour', fmtDate(result.returnDate)],
                ['Jours', String(result.days)],
                ['Chauffeur', result.withDriver ? 'Inclus' : 'Non inclus'],
                ['Montant', fmtAmt(result.amount, result.currency)],
              ].map(([k,v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-slate-500">{k}</span>
                  <span className="font-semibold font-mono text-xs">{v}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => downloadCarVoucher(result, employee)}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
                ⬇ Télécharger Voucher Véhicule
              </button>
              <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] transition-colors">Fermer</button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────
// GROUP BOOKING MODAL — même UX, mock + contrainte groupe cohérent
// ─────────────────────────────────────────────────────────
function GroupBookingModal({ employees, onClose, onBooked }: { employees: any[]; onClose: () => void; onBooked: (b:any) => void }) {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [origin, setOrigin] = useState('Dakar (DSS)');
  const [originCode, setOriginCode] = useState('DSS');
  const [destination, setDestination] = useState('');
  const [destinationCode, setDestinationCode] = useState('');
  const [departDate, setDepartDate] = useState('');
  // GROUPE: une seule classe pour tout le monde
  const [cabinClass, setCabinClass] = useState('economy');
  const [searching, setSearching] = useState(false);
  const [offers, setOffers] = useState<any[]>([]);
  const [selectedOffer, setSelectedOffer] = useState<any | null>(null);
  const [booking, setBooking] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState('');
  const today = new Date().toISOString().split('T')[0];
  const teamA = employees.filter(e => e.team === 'A');
  const teamB = employees.filter(e => e.team === 'B');

  async function handleSearch() {
    if (!destinationCode) { setError('Sélectionnez une destination'); return; }
    if (!departDate) { setError('Date requise'); return; }
    setError(''); setSearching(true);
    const res = await mockSearchFlights({ originIata:originCode, destinationIata:destinationCode, departDate, passengers:1, cabinClass });
    setSearching(false);
    if (res && res.length > 0) { setOffers(res.slice(0,8)); setStep(3); }
    else setError('Aucun vol trouvé.');
  }

  async function handleBook() {
    if (!selectedOffer || !selected.length) { setError('Sélectionnez un vol et des personnes'); return; }
    setBooking(true); setError('');
    const booked = [];
    for (const eid of selected) {
      const emp = employees.find(e => e.id === eid);
      if (!emp) continue;
      const res = await mockBookFlight({ offerId: selectedOffer.id, passengers:1, employeeData:emp });
      if (res) {
        const sl = sliceInfo(selectedOffer);
        booked.push({
          id: res.id || `BKG-GRP-${Date.now()}-${eid}`,
          eid, name:`${emp.firstName} ${emp.lastName}`,
          role:emp.role, team:emp.team, type:'flight', status:'confirmed',
          airline: sl?.airline, from:origin, to:destination,
          fromCode:sl?.originCode, toCode:sl?.destCode, departDate,
          cabinClass, // même classe pour tous
          amount: Math.round(parseFloat(selectedOffer.total_amount||'0')),
          currency: selectedOffer.total_currency||'XOF',
          offerId:selectedOffer.id, orderId:res.id,
          duffelRef:res.booking_reference, bookedAt:today,
        });
      }
    }
    setBooking(false);
    if (booked.length > 0) { setResults(booked); onBooked(booked); setStep(4); }
    else setError('Erreur lors des réservations.');
  }

  const totalCost = selectedOffer ? Math.round(parseFloat(selectedOffer.total_amount||'0')) * selected.length : 0;

  return (
    <Modal onClose={onClose} maxW="max-w-3xl">
      <ModalHeader title="Réservation de groupe" sub={`Même vol · Même classe · Même destination pour tous les membres sélectionnés`} onClose={onClose} />
      <div className="px-6 pt-4 pb-2 flex items-center gap-2">
        {['Sélection','Trajet & Classe','Vols','Émission'].map((s,i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step>i+1?'bg-emerald-500 text-white':step===i+1?'bg-[#003087] text-white':'bg-slate-100 text-slate-400'}`}>{step>i+1?'✓':i+1}</div>
              <span className="text-[10px] text-slate-500 whitespace-nowrap">{s}</span>
            </div>
            {i<3&&<div className={`flex-1 h-px mx-2 mb-4 ${step>i+1?'bg-emerald-400':'bg-slate-200'}`}/>}
          </div>
        ))}
      </div>

      <div className="px-6 pb-6">
        {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>}

        {step === 1 && (
          <div>
            <div className="flex gap-2 mb-3 flex-wrap">
              <button onClick={() => setSelected(teamA.map(e=>e.id))} className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-xl text-xs font-semibold hover:bg-blue-200">Tout Éq. A ({teamA.length})</button>
              <button onClick={() => setSelected(teamB.map(e=>e.id))} className="px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-xl text-xs font-semibold hover:bg-emerald-200">Tout Éq. B ({teamB.length})</button>
              <button onClick={() => setSelected(employees.map(e=>e.id))} className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-200">Tout ({employees.length})</button>
              <button onClick={() => setSelected([])} className="px-3 py-1.5 bg-slate-100 text-slate-500 rounded-xl text-xs font-semibold hover:bg-slate-200">Vider</button>
              <Badge variant="info">{selected.length} sélectionné(s)</Badge>
            </div>
            <div className="max-h-72 overflow-y-auto space-y-1.5 mb-4">
              {employees.map(emp => (
                <label key={emp.id} className={`flex items-center gap-3 p-2.5 rounded-xl cursor-pointer border-2 transition-all ${selected.includes(emp.id) ? 'border-[#003087] bg-[#003087]/5' : 'border-transparent bg-slate-50 hover:bg-slate-100'}`}>
                  <input type="checkbox" className="w-4 h-4 rounded accent-[#003087]" checked={selected.includes(emp.id)} onChange={ev => {
                    ev.target.checked ? setSelected(p=>[...p,emp.id]) : setSelected(p=>p.filter(x=>x!==emp.id));
                  }} style={{ width:'auto' }} />
                  <Avatar firstName={emp.firstName} lastName={emp.lastName} team={emp.team} size={28} />
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
                    <p className="text-xs text-slate-400">{ROLE_LBL[emp.role]} · Éq.{emp.team} · {emp.homeBase}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <Badge variant={emp.team==='A'?'info':'success'}>Éq.{emp.team}</Badge>
                    <Badge variant="default">{CLASS_LBL[emp.bookingClass]}</Badge>
                  </div>
                </label>
              ))}
            </div>
            <button disabled={!selected.length} onClick={() => setStep(2)} className="w-full py-3 rounded-xl bg-[#003087] text-white font-semibold text-sm hover:bg-[#002266] transition-colors disabled:opacity-50">
              Continuer avec {selected.length} personne(s) →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            {/* Rappel groupe */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800 font-semibold">
              ⚠ Réservation groupe : tous les {selected.length} membres voyageront sur le <strong>même vol</strong>, à la <strong>même date</strong>, en <strong>même classe</strong>.
            </div>
            <div className="grid grid-cols-2 gap-4">
              <LocationField label="Départ (même pour tous)" value={origin} code={originCode} onChange={(v,c)=>{setOrigin(v);setOriginCode(c);}} />
              <LocationField label="Destination (même pour tous)" value={destination} code={destinationCode} placeholder="Rechercher destination…" onChange={(v,c)=>{setDestination(v);setDestinationCode(c);}} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Date de départ (même pour tous)</label>
                <input type="date" min={today} value={departDate} onChange={e=>setDepartDate(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Classe (même pour tous)</label>
                <select value={cabinClass} onChange={e=>setCabinClass(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087]">
                  <option value="economy">Économique</option>
                  <option value="business">Business</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={()=>setStep(1)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50">← Retour</button>
              <button onClick={handleSearch} disabled={searching} className="flex-1 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] disabled:opacity-60 flex items-center justify-center gap-2">
                {searching ? <><Spinner size={16}/><span>Recherche…</span></> : 'Rechercher les vols'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-semibold">{offers.length} vols · {origin} → {destination}</p>
              <button onClick={()=>{setStep(2);setOffers([]);setSelectedOffer(null);}} className="text-xs text-slate-500 underline hover:text-slate-800">← Modifier</button>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1 mb-4">
              {offers.map(offer => {
                const sl = sliceInfo(offer);
                if (!sl) return null;
                const amt = parseFloat(offer.total_amount||'0');
                return (
                  <div key={offer.id} onClick={()=>setSelectedOffer(offer)}
                    className={`border-2 rounded-xl p-3.5 cursor-pointer transition-all ${selectedOffer?.id===offer.id?'border-[#003087] bg-[#003087]/5':'border-slate-200 hover:border-[#003087]/50'}`}>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold text-sm">{sl.dep} → {sl.arr}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{sl.airline} {sl.flightNo} · {sl.duration} · {sl.stops===0?'Direct':`${sl.stops} escale(s)`}</p>
                        <p className="text-xs text-slate-400 mt-1">{CLASS_LBL[cabinClass]} · {selected.length} passagers</p>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-[#003087]">{amt>0?`${Math.round(amt).toLocaleString('fr-FR')} ${offer.total_currency}`:'Sur devis'}</p>
                        <p className="text-xs text-slate-400">/ pers.</p>
                        {selectedOffer?.id===offer.id&&<p className="text-xs text-emerald-600 font-semibold">✓ Sélectionné</p>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {selectedOffer && (
              <div className="bg-slate-50 rounded-xl px-4 py-3 mb-4 flex justify-between items-center">
                <span className="text-sm text-slate-600">Coût total ({selected.length} billets · {CLASS_LBL[cabinClass]})</span>
                <span className="text-xl font-black text-[#003087]">{fmtAmt(totalCost, selectedOffer.total_currency||'XOF')}</span>
              </div>
            )}
            <div className="flex gap-3">
              <button onClick={()=>setStep(2)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50">← Retour</button>
              <button onClick={handleBook} disabled={!selectedOffer||booking}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-60 flex items-center justify-center gap-2">
                {booking ? <><Spinner size={16}/><span>Émission de {selected.length} billets…</span></> : `Confirmer ${selected.length} réservations`}
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
            <h3 className="text-xl font-bold mb-1">{results.length} billets émis</h3>
            <p className="text-sm text-slate-500 mb-2">{origin} → {destination} · {fmtDate(departDate)} · {CLASS_LBL[cabinClass]}</p>
            <div className="max-h-48 overflow-y-auto space-y-1.5 mb-4">
              {results.map(r => (
                <div key={r.id} className="flex justify-between items-center px-3 py-2 bg-slate-50 rounded-xl text-sm">
                  <span className="font-semibold">{r.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#003087]">{r.duffelRef || r.orderId || '—'}</span>
                    {/* Téléchargement individuel */}
                    <button
                      onClick={() => {
                        const emp = employees.find(e => e.id === r.eid);
                        if (emp) downloadETicket(r, emp);
                      }}
                      className="px-2 py-0.5 bg-[#003087] text-white rounded-lg text-xs font-bold hover:bg-[#002266]">⬇</button>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-2xl font-black text-[#003087] mb-6">{fmtAmt(totalCost, selectedOffer?.total_currency||'XOF')}</p>
            <button onClick={onClose} className="w-full py-3 rounded-xl bg-[#003087] text-white font-semibold hover:bg-[#002266]">Fermer</button>
          </div>
        )}
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────
// VIEW ORDER MODAL — utilise mock + bouton téléchargement e-ticket
// ─────────────────────────────────────────────────────────
function ViewOrderModal({ booking, employees, onClose, onCancel }: { booking: any; employees: any[]; onClose: () => void; onCancel?: (id: string) => void }) {
  const [order, setOrder] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [done, setDone] = useState(false);

  const employee = employees.find(e => e.id === booking.eid);

  useEffect(() => {
    if (booking.orderId) {
      mockGetOrder(booking.orderId).then(r => { setOrder(r); setLoading(false); });
    } else setLoading(false);
  }, [booking.orderId]);

  async function handleCancel() {
    if (!booking.orderId) return;
    setCancelling(true);
    const ok = await mockCancelOrder(booking.orderId);
    setCancelling(false);
    if (ok) { setDone(true); if (onCancel) onCancel(booking.id); }
  }

  const typeIcon: Record<string,string> = { flight:'✈', hotel:'🏨', car:'🚗' };
  const typeLabel: Record<string,string> = { flight:'Vol', hotel:'Hôtel', car:'Véhicule' };

  // Champs selon le type
  const fields = booking.type === 'flight' ? [
    ['ID Booking', booking.id],
    ['Order ID', booking.orderId || 'N/A'],
    ['Référence billet', booking.duffelRef || booking.bookingRef || 'N/A'],
    ['Statut', booking.status],
    ['Passager', booking.name],
    ['Compagnie', booking.airline || '—'],
    ['De → Vers', `${booking.from || '—'} → ${booking.to || '—'}`],
    ['Date', fmtDate(booking.departDate)],
    ['Classe', CLASS_LBL[booking.cabinClass] || '—'],
    ['Montant', fmtAmt(booking.amount || 0, booking.currency)],
    ['Réservé le', fmtDate(booking.bookedAt)],
  ] : booking.type === 'hotel' ? [
    ['ID Booking', booking.id],
    ['Order ID', booking.orderId || 'N/A'],
    ['Référence', booking.bookingRef || 'N/A'],
    ['Statut', booking.status],
    ['Client', booking.name],
    ['Hôtel', booking.hotelName || '—'],
    ['Ville', booking.hotelCity || '—'],
    ['Chambre', booking.roomType || '—'],
    ['Check-in', fmtDate(booking.checkin)],
    ['Check-out', fmtDate(booking.checkout)],
    ['Nuits', String(booking.nights || '—')],
    ['Petit-déj.', booking.breakfast ? 'Inclus' : 'Non inclus'],
    ['Montant', fmtAmt(booking.amount || 0, booking.currency)],
    ['Réservé le', fmtDate(booking.bookedAt)],
  ] : [
    ['ID Booking', booking.id],
    ['Order ID', booking.orderId || 'N/A'],
    ['Référence', booking.bookingRef || 'N/A'],
    ['Statut', booking.status],
    ['Client', booking.name],
    ['Véhicule', booking.carModel || '—'],
    ['Catégorie', booking.carCategory || '—'],
    ['Loueur', booking.carCompany || '—'],
    ['Retrait', booking.pickupLocation || '—'],
    ['Date retrait', fmtDate(booking.pickupDate)],
    ['Date retour', fmtDate(booking.returnDate)],
    ['Jours', String(booking.days || '—')],
    ['Chauffeur', booking.withDriver ? 'Inclus' : 'Non inclus'],
    ['Montant', fmtAmt(booking.amount || 0, booking.currency)],
    ['Réservé le', fmtDate(booking.bookedAt)],
  ];

  return (
    <Modal onClose={onClose} maxW="max-w-lg">
      <ModalHeader title={`${typeIcon[String(booking.type)] || '📋'} Détails ${typeLabel[String(booking.type)] || 'réservation'}`} sub={`${booking.name} · ${booking.hotelName || booking.airline || booking.carModel || '—'}`} onClose={onClose} />
      <div className="p-6">
        {loading ? (
          <div className="flex justify-center py-10"><Spinner size={24} color="#003087" /></div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {fields.map(([k,v]) => (
                <div key={k} className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-400 mb-1">{k}</p>
                  <p className="font-semibold text-sm break-all">{v}</p>
                </div>
              ))}
            </div>
            {order && (
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Données de réservation</p>
                <pre className="bg-slate-900 text-green-400 rounded-xl p-3 text-xs overflow-auto max-h-36 leading-relaxed">{JSON.stringify(order,null,2)}</pre>
              </div>
            )}
            {/* Bouton téléchargement selon type */}
            {employee && booking.status === 'confirmed' && (
              <button onClick={() => {
                if (booking.type === 'flight') downloadETicket(booking, employee);
                else if (booking.type === 'hotel') downloadHotelVoucher(booking, employee);
                else if (booking.type === 'car') downloadCarVoucher(booking, employee);
              }}
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 flex items-center justify-center gap-2">
                ⬇ Télécharger {booking.type === 'flight' ? 'E-Ticket' : 'Voucher'}
              </button>
            )}
            {!done && booking.status === 'confirmed' && booking.orderId && (
              <button onClick={handleCancel} disabled={cancelling}
                className="w-full py-2.5 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 flex items-center justify-center gap-2 disabled:opacity-60">
                {cancelling ? <><Spinner size={15}/><span>Annulation en cours…</span></> : 'Annuler cette réservation'}
              </button>
            )}
            {done && <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-4 py-3 text-sm text-center">Réservation annulée avec succès</div>}
          </div>
        )}
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────
// ROTATION CARD — inchangé
// ─────────────────────────────────────────────────────────
function RotationCard({ rotation, onGroupBook, onFlightBook, onHotelBook, onCarBook }: { rotation: any; onGroupBook?: (arg?: any)=>void; onFlightBook?: (arg?: any)=>void; onHotelBook?: (arg?: any)=>void; onCarBook?: (arg?: any)=>void }) {
  const prog = Math.round((rotation.daysElapsed / rotation.daysTotal) * 100);
  const urgent = rotation.daysRemaining <= 7;
  const b = rotation.bkg;
  const pending = Object.values(b).filter(x => !x).length;

  // Timeline synchronisée crew change
  const timeline = [
    {
      phase: `J-5 · ${rotation.mobilizationDate} — Mobilisation Équipe ${rotation.teamOnshore}`,
      color: '#6366f1',
      icon: '📋',
      items: [
        { key:'inboundFlights', label:`✈ Vols Équipe ${rotation.teamOnshore} → Dakar (domicile → DSS)`, date: rotation.teamBFlightDate, action:'Vol', onAction: onFlightBook },
        { key:'inboundHotel',   label:`🏨 Hôtels Dakar pour Équipe ${rotation.teamOnshore} (${rotation.teamBHotelCheckin} → ${rotation.teamBHotelCheckout})`, date: rotation.teamBHotelCheckin, action:'Hôtel', onAction: onHotelBook },
      ]
    },
    {
      phase: `J-3 · ${rotation.teamBFlightDate} — Arrivée Équipe ${rotation.teamOnshore} à Dakar`,
      color: '#f59e0b',
      icon: '🛬',
      items: [
        { key:'inboundTransfer', label:`🚗 Transferts Aéroport DSS → Hôtel (Équipe ${rotation.teamOnshore})`, date: rotation.teamBFlightDate, action:'Voiture', onAction: onCarBook },
      ]
    },
    {
      phase: `J-1 · ${rotation.helicopterDate} 08h00 — Embarquement Équipe ${rotation.teamOnshore}`,
      color: '#10b981',
      icon: '🚁',
      items: [
        { key:'helicopter', label:`🚁 Hélicoptère Dakar → FPSO (Équipe ${rotation.teamOnshore})`, date: rotation.helicopterDate, action:'Héli', onAction: null },
      ]
    },
    {
      phase: `J0 · ${rotation.crewChangeDate} 08h00 — CREW CHANGE`,
      color: '#ef4444',
      icon: '⚓',
      items: [
        { key:'outboundHotel', label:`🏨 Hôtels Dakar pour Équipe ${rotation.teamOffshore} (repos · ${rotation.teamAHotelCheckin} → ${rotation.teamAHotelCheckout})`, date: rotation.teamAHotelCheckin, action:'Hôtel', onAction: onHotelBook },
      ]
    },
    {
      phase: `J+1 · ${rotation.teamAFlightDate} — Retour Équipe ${rotation.teamOffshore} domicile`,
      color: '#003087',
      icon: '✈',
      items: [
        { key:'outboundFlights',   label:`✈ Vols retour Équipe ${rotation.teamOffshore} → domicile (DSS → bases)`, date: rotation.teamAFlightDate, action:'Vol', onAction: onFlightBook },
        { key:'outboundTransfer',  label:`🚗 Transferts Hôtel → Aéroport DSS (Équipe ${rotation.teamOffshore})`, date: rotation.teamAFlightDate, action:'Voiture', onAction: onCarBook },
      ]
    },
  ];

  return (
    <div className={`rounded-2xl border-2 overflow-hidden ${urgent ? 'border-amber-400' : 'border-slate-200 bg-white'}`}>
      {/* Header */}
      <div className={`px-6 py-5 text-white ${rotation.status === 'active' ? 'bg-gradient-to-r from-[#003087] to-[#0055cc]' : 'bg-slate-700'}`}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold opacity-70 uppercase tracking-wider">Cycle {rotation.cycle}</span>
              <Badge variant="ghost">{rotation.status === 'active' ? 'EN COURS' : 'À VENIR'}</Badge>
            </div>
            <p className="text-xl font-bold">{rotation.vessel}</p>
            <p className="text-sm opacity-80 mt-0.5">{rotation.location}</p>
          </div>
          {urgent && (
            <div className="flex items-center gap-2 bg-amber-500 px-3 py-2 rounded-xl">
              <PulsingDot color="#fff" />
              <span className="font-black text-sm">J-{rotation.daysRemaining}</span>
            </div>
          )}
          {!urgent && rotation.status === 'upcoming' && (
            <div className="bg-white/20 px-3 py-2 rounded-xl text-center">
              <p className="text-2xl font-black">{rotation.daysRemaining}j</p>
              <p className="text-xs opacity-70">restants</p>
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[{team:rotation.teamOffshore,label:'En mer',icon:'⚓',sub:`Embarqué le ${rotation.startDate}`},{team:rotation.teamOnshore,label:'Relève / Repos',icon:'🏨',sub:`Crew change le ${rotation.crewChangeDate}`}].map(item => (
            <div key={item.team} className="bg-white/15 rounded-xl p-3">
              <p className="text-xs font-bold opacity-70 uppercase mb-1">{item.icon} {item.label}</p>
              <p className="text-2xl font-black">Équipe {item.team}</p>
              <p className="text-xs opacity-60 mt-1">{item.sub}</p>
            </div>
          ))}
        </div>
        {rotation.status === 'active' && (
          <div>
            <div className="flex justify-between text-xs opacity-70 mb-1.5">
              <span>{rotation.startDate}</span>
              <span className="font-bold">{rotation.daysElapsed}j / {rotation.daysTotal}j ({prog}%)</span>
              <span>🔴 {rotation.crewChangeDate}</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${urgent ? 'bg-amber-400' : 'bg-white/60'}`} style={{ width:`${prog}%`, transition:'width 0.8s ease' }} />
            </div>
            <div className="flex justify-between text-xs opacity-60 mt-1">
              <span>Départ FPSO</span>
              <span>{rotation.daysRemaining > 0 ? `⚠ Crew change dans ${rotation.daysRemaining} jour(s)` : 'Crew change aujourd\'hui'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Timeline workflow */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">📅 Planning Crew Change — Cycle {rotation.cycle}</p>
          {pending > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 border border-red-200 rounded-xl">
              <PulsingDot color="#ef4444" />
              <span className="text-xs font-bold text-red-700">{pending} action(s) manquante(s)</span>
            </div>
          )}
          {pending === 0 && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">✓ Tout planifié</span>
          )}
        </div>

        <div className="space-y-3">
          {timeline.map((ph, pi) => (
            <div key={pi} className="relative">
              {/* Phase header */}
              <div className="flex items-center gap-2 mb-2 px-1">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0" style={{ background: ph.color }}>
                  <span className="text-white text-[10px]">{ph.icon}</span>
                </div>
                <span className="text-xs font-bold text-slate-700">{ph.phase}</span>
              </div>

              {/* Phase items */}
              <div className="space-y-1.5 ml-8">
                {ph.items.map(item => (
                  <div key={item.key} className={`flex items-center gap-2.5 rounded-xl px-3 py-2 border ${b[item.key] ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] flex-shrink-0 font-bold ${b[item.key] ? 'bg-emerald-500' : 'bg-red-500'}`}>
                      {b[item.key] ? '✓' : '!'}
                    </div>
                    <span className={`text-xs font-semibold flex-1 ${b[item.key] ? 'text-emerald-800' : 'text-red-800'}`}>{item.label}</span>
                    {!b[item.key] && item.onAction && (
                      <button
                        onClick={() => item.onAction && item.onAction()}
                        className={`text-xs font-bold text-white rounded-lg px-2.5 py-1 flex-shrink-0 transition-colors ${
                          item.action === 'Vol' ? 'bg-[#003087] hover:bg-[#002266]' :
                          item.action === 'Hôtel' ? 'bg-emerald-600 hover:bg-emerald-700' :
                          item.action === 'Voiture' ? 'bg-amber-600 hover:bg-amber-700' :
                          'bg-slate-600 hover:bg-slate-700'
                        }`}>
                        {item.action === 'Vol' ? '✈ Réserver' : item.action === 'Hôtel' ? '🏨 Réserver' : '🚗 Réserver'}
                      </button>
                    )}
                    {!b[item.key] && !item.onAction && (
                      <span className="text-xs font-bold text-slate-400 bg-slate-100 rounded-lg px-2.5 py-1 flex-shrink-0">À organiser</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Connector line */}
              {pi < timeline.length - 1 && (
                <div className="w-px h-2 bg-slate-200 ml-11 my-0.5" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// MAIN DASHBOARD — inchangé sauf passage de employees à ViewOrderModal
// ─────────────────────────────────────────────────────────

export default function ModecDashboard() {
  const [employees, setEmployees] = useState(ALL_EMP);
  const [bookings, setBookings] = useState<any[]>([]);
  const [tab, setTab] = useState('overview');
  const [empSearch, setEmpSearch] = useState('');
  const [teamFilter, setTeamFilter] = useState('all');
  const [bkgFilter, setBkgFilter] = useState('all');

  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState<any | null>(null);
  const [deleteModal, setDeleteModal] = useState<any | null>(null);
  const [bookModal, setBookModal] = useState<any | null>(null);
  const [hotelModal, setHotelModal] = useState<any | null>(null);
  const [carModal, setCarModal] = useState<any | null>(null);
  const [groupModal, setGroupModal] = useState(false);
  const [viewBkgModal, setViewBkgModal] = useState<any | null>(null);

  function addEmployee(e: any) { setEmployees((p: any[]) => [...p, e]); setAddModal(false); }
  function updateEmployee(e: any) { setEmployees((p: any[]) => p.map(x => x.id === e.id ? e : x)); setEditModal(null); }
  function deleteEmployee(id: string) { setEmployees((p: any[]) => p.filter((e: any) => e.id !== id)); setDeleteModal(null); }
  function addBookings(bkgs: any[]) { setBookings((p: any[]) => [...p, ...bkgs]); }
  function addBooking(b: any) { setBookings((p: any[]) => [...p, b]); }
  function cancelBooking(id: string) { setBookings((p: any[]) => p.map((b: any) => b.id === id ? { ...b, status:'cancelled' } : b)); }

  const teamA = employees.filter(e => e.team === 'A');
  const teamB = employees.filter(e => e.team === 'B');
  const filteredEmp = employees.filter(e => {
    const tm = teamFilter === 'all' || e.team === teamFilter;
    const s = !empSearch || `${e.firstName} ${e.lastName} ${e.matricule} ${e.role} ${e.department} ${e.homeBase}`.toLowerCase().includes(empSearch.toLowerCase());
    return tm && s;
  });
  const filteredBkg = bookings.filter(b => bkgFilter === 'all' || b.status === bkgFilter);
  const critDocs = employees.filter(e => getDays(e.passportExpiry) < 30 || getDays(e.medicalCertExpiry) < 30).length;
  const pendingOps = Object.values(ROT_CURRENT.bkg).filter(x => !x).length;

  const TABS = [
    { id:'overview', label:'Vue d\'ensemble' },
    { id:'rotations', label:'Rotations', badge: ALERTS.filter(a=>a.type==='critical').length },
    { id:'pob', label:'POB / Manifests' },
    { id:'employees', label:'Personnel' },
    { id:'bookings', label:'Réservations', badge: bookings.filter(b=>b.status==='confirmed').length || undefined },
    { id:'compliance', label:'Conformité', badge: critDocs || undefined },
    { id:'analytics', label:'Analytiques' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700;800&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#003087] to-[#0055cc] flex items-center justify-center text-white text-base">⚓</div>
            <div>
              <p className="font-bold text-slate-900 leading-none" style={{fontFamily:'Space Grotesk,sans-serif'}}>MODEC Corporate</p>
              <p className="text-xs text-slate-400 mt-0.5">Eazy-Visa — Logistics Operations Center</p>
            </div>
          </div>
          {pendingOps > 0 && (
            <div className="hidden lg:flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2">
              <PulsingDot />
              <span className="text-sm font-semibold text-amber-900">Cycle 47 actif — J-{ROT_CURRENT.daysRemaining} avant crew change</span>
              <Badge variant="warning">🚨 {pendingOps} action(s)</Badge>
            </div>
          )}
          <div className="flex items-center gap-2">
            <button onClick={() => setGroupModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] transition-colors shadow">
              ✈ Réservation groupe
            </button>
            <button onClick={() => setAddModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50 transition-colors">
              + Collaborateur
            </button>
          </div>
        </div>
        <div className="flex items-center gap-1 px-6 pb-0 overflow-x-auto border-t border-slate-100">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-all ${tab === t.id ? 'text-[#003087] border-[#003087]' : 'text-slate-500 border-transparent hover:text-slate-800'}`}>
              {t.label}
              {t.badge != null && t.badge > 0 && (
                <span className="h-4 w-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold">{t.badge}</span>
              )}
            </button>
          ))}
        </div>
      </header>

      <main className="p-6 w-full">

        {/* Critical alerts banner */}
        {ALERTS.filter(a => a.type === 'critical').length > 0 && tab === 'overview' && (
          <div className="mb-6 bg-red-600 rounded-2xl p-4 text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-lg">⚠</span>
              <span className="font-bold">Actions Critiques Requises</span>
              <Badge variant="ghost">{ALERTS.filter(a=>a.type==='critical').length} alertes</Badge>
            </div>
            <div className="grid gap-2 md:grid-cols-2">
              {ALERTS.filter(a => a.type === 'critical').map(a => (
                <div key={a.id} className="flex items-start gap-3 bg-white/15 rounded-xl p-3">
                  <p className="text-sm font-semibold flex-1">{a.message}</p>
                  {a.days && <span className="text-xs opacity-70">J-{a.days}</span>}
                  {a.action && (
                    <button onClick={() => setGroupModal(true)} className="bg-white text-red-700 text-xs font-bold px-2.5 py-1.5 rounded-lg hover:bg-red-50 flex-shrink-0">{a.action}</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── OVERVIEW ── */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label:'Personnel total', value:employees.length, sub:'40 membres mobilisés', icon:'👥', color:'bg-blue-50 text-blue-600', onClick:()=>setTab('employees') },
                { label:'En mer — Éq. A', value:teamA.length, sub:'FPSO MODEC VENTURE II', icon:'⚓', color:'bg-[#003087]/10 text-[#003087]', onClick:()=>setTab('pob') },
                { label:'Au repos — Éq. B', value:teamB.length, sub:`Crew change J-${ROT_CURRENT.daysRemaining}`, icon:'🏨', color:'bg-emerald-50 text-emerald-600', onClick:()=>setTab('rotations'), pulse:true },
                { label:'Actions requises', value:pendingOps+critDocs, sub:`${pendingOps} réserv. · ${critDocs} docs`, icon:'⚠', color:'bg-amber-50 text-amber-600', onClick:()=>setTab('compliance'), pulse:pendingOps+critDocs>0 },
              ].map((k,i) => (
                <div key={i} onClick={k.onClick} className="relative bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer">
                  {k.pulse && <div className="absolute top-3 right-3"><PulsingDot /></div>}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{k.label}</p>
                      <p className="mt-2 text-3xl font-black text-slate-900" style={{fontFamily:'Space Grotesk,sans-serif'}}>{k.value}</p>
                      <p className="mt-1 text-xs text-slate-500">{k.sub}</p>
                    </div>
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg ${k.color}`}>{k.icon}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              <RotationCard rotation={ROT_CURRENT} onGroupBook={() => setGroupModal(true)} onFlightBook={() => setGroupModal(true)} onHotelBook={() => setGroupModal(true)} onCarBook={() => setGroupModal(true)} />
              <RotationCard rotation={ROT_NEXT} onGroupBook={() => setGroupModal(true)} onFlightBook={() => setGroupModal(true)} onHotelBook={() => setGroupModal(true)} onCarBook={() => setGroupModal(true)} />
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <p className="font-bold text-slate-900 mb-4" style={{fontFamily:'Space Grotesk,sans-serif'}}>Actions Rapides</p>
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
                {[
                  { label:'✈ Vols retour\nÉquipe A', color:'from-red-500 to-rose-600', urgent:true, onClick:() => setGroupModal(true) },
                  { label:'🏨 Hôtels Dakar\nÉquipe A (retour)', color:'from-emerald-600 to-emerald-700', urgent:true, onClick:() => setGroupModal(true) },
                  { label:'🚗 Transferts\nAéroport → Hôtel', color:'from-amber-500 to-orange-500', urgent:true, onClick:() => setGroupModal(true) },
                  { label:'📋 POB Manifest\nActuel', color:'from-slate-600 to-slate-700', onClick:()=>setTab('pob') },
                ].map((a,i) => (
                  <button key={i} onClick={a.onClick}
                    className={`relative flex flex-col items-start p-4 rounded-xl bg-gradient-to-br ${a.color} text-white text-left hover:opacity-90 transition-opacity shadow-md`}>
                    {a.urgent && <span className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full animate-ping" />}
                    <span className="text-sm font-bold leading-tight whitespace-pre-line">{a.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <p className="font-bold text-slate-900 mb-4 flex items-center gap-2" style={{fontFamily:'Space Grotesk,sans-serif'}}>📅 Calendrier Crew Change — Cycle 47</p>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { date:'22 Fév', label:'Éq.B arrive Dakar', sub:'Check-in hôtels (J-3)', status:'done', icon:'🛬' },
                  { date:'24 Fév 08h00', label:'Hélico Dakar → FPSO', sub:'Éq.B embarque (J-1)', status:'done', icon:'🚁' },
                  { date:'25 Fév 08h00', label:'CREW CHANGE', sub:'Éq.A débarque · Éq.B prend le quart', status:'today', icon:'⚓' },
                  { date:'26 Fév', label:'Éq.A vols retour', sub:'DSS → domicile (J+1)', status:'missing', icon:'✈' },
                ].map((ev, i) => (
                  <div key={i} className={`rounded-xl p-3 border-2 ${ev.status === 'done' ? 'bg-emerald-50 border-emerald-200' : ev.status === 'today' ? 'bg-amber-50 border-amber-300' : 'bg-red-50 border-red-200'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{ev.icon}</span>
                      <span className={`text-xs font-bold ${ev.status === 'done' ? 'text-emerald-700' : ev.status === 'today' ? 'text-amber-700' : 'text-red-700'}`}>{ev.date}</span>
                    </div>
                    <p className={`text-sm font-bold ${ev.status === 'done' ? 'text-emerald-900' : ev.status === 'today' ? 'text-amber-900' : 'text-red-900'}`}>{ev.label}</p>
                    <p className={`text-xs mt-0.5 ${ev.status === 'done' ? 'text-emerald-600' : ev.status === 'today' ? 'text-amber-600' : 'text-red-600'}`}>{ev.sub}</p>
                    {ev.status === 'done' && <p className="text-xs font-bold text-emerald-600 mt-1">✓ Planifié</p>}
                    {ev.status === 'missing' && <p className="text-xs font-bold text-red-600 mt-1">⚠ Action requise</p>}
                    {ev.status === 'today' && <p className="text-xs font-bold text-amber-600 mt-1 animate-pulse">● J-{ROT_CURRENT.daysRemaining}</p>}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <p className="font-bold text-slate-900 mb-4 flex items-center gap-2" style={{fontFamily:'Space Grotesk,sans-serif'}}>🔔 Toutes les Alertes</p>
              <div className="space-y-2.5">
                {ALERTS.map(a => (
                  <div key={a.id} className={`flex items-start gap-3 p-3 rounded-xl ${a.type==='critical'?'bg-red-50 border border-red-200':a.type==='warning'?'bg-amber-50 border border-amber-200':'bg-blue-50 border border-blue-100'}`}>
                    <span className="text-base mt-0.5 flex-shrink-0">{a.type==='critical'?'🚨':a.type==='warning'?'⚠':'ℹ'}</span>
                    <p className={`text-sm font-semibold flex-1 ${a.type==='critical'?'text-red-900':a.type==='warning'?'text-amber-900':'text-blue-900'}`}>{a.message}</p>
                    {a.days && <Badge variant={a.type==='critical'?'danger':a.type==='warning'?'warning':'info'}>J-{a.days}</Badge>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── ROTATIONS ── */}
        {tab === 'rotations' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900" style={{fontFamily:'Space Grotesk,sans-serif'}}>Gestion des Rotations</h1>
                <p className="text-sm text-slate-500 mt-1">Cycles 28 jours · FPSO MODEC VENTURE II · Bloc AGC</p>
              </div>
              <button onClick={() => setGroupModal(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] shadow">+ Réservation groupe</button>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              <RotationCard rotation={ROT_CURRENT} onGroupBook={() => setGroupModal(true)} onFlightBook={() => setGroupModal(true)} onHotelBook={() => setGroupModal(true)} onCarBook={() => setGroupModal(true)} />
              <RotationCard rotation={ROT_NEXT} onGroupBook={() => setGroupModal(true)} onFlightBook={() => setGroupModal(true)} onHotelBook={() => setGroupModal(true)} onCarBook={() => setGroupModal(true)} />
            </div>
          </div>
        )}

        {/* ── POB ── */}
        {tab === 'pob' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-slate-900" style={{fontFamily:'Space Grotesk,sans-serif'}}>POB — Persons On Board</h1>
                <p className="text-sm text-slate-500 mt-1">FPSO MODEC VENTURE II · Cycle 47 · En temps réel</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-semibold hover:bg-slate-900">⬇ Exporter PDF</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                ['Total à bord', teamA.length, 'bg-[#003087] text-white'],
                ['Ingénieurs', teamA.filter(e=>e.role==='engineer').length, 'bg-white border border-slate-100'],
                ['Techniciens', teamA.filter(e=>e.role==='technician').length, 'bg-white border border-slate-100'],
                ['Superviseurs', teamA.filter(e=>e.role==='supervisor').length, 'bg-white border border-slate-100'],
                ['Managers', teamA.filter(e=>e.role==='manager').length, 'bg-white border border-slate-100'],
              ].map(([l,v,cls]) => (
                <div key={l} className={`rounded-2xl p-4 shadow-sm ${cls}`}>
                  <p className="text-xs font-bold uppercase tracking-wider mb-2 opacity-70">{l}</p>
                  <p className="text-4xl font-black" style={{fontFamily:'Space Grotesk,sans-serif'}}>{v}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-bold text-slate-900">Manifest POB — Équipe A · En mer · FPSO MODEC VENTURE II</span>
                  <Badge variant="success">Live</Badge>
                </div>
                <div className="text-xs text-slate-500 font-semibold">Débarquement prévu : <strong className="text-red-600">25 Fév 2026</strong></div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase">
                      {['#','Matricule','Nom & Prénom','Rôle','Nationalité','Passeport','Embarq.','Désembarq.','Vol retour','Hôtel','Actions'].map(h => (
                        <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {teamA.map((emp, i) => {
                      const hasFlight = bookings.some(b => b.eid === emp.id && b.type === 'flight' && b.status === 'confirmed');
                      const hasHotel = bookings.some(b => b.eid === emp.id && b.type === 'hotel' && b.status === 'confirmed');
                      const ppWarn = getDays(emp.passportExpiry) < 90;
                      return (
                        <tr key={emp.id} className="hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
                          <td className="px-4 py-3 text-slate-400 text-xs font-mono">{i+1}</td>
                          <td className="px-4 py-3 font-mono text-xs text-slate-500">{emp.matricule}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Avatar firstName={emp.firstName} lastName={emp.lastName} team={emp.team} size={28} />
                              <div>
                                <p className="font-semibold text-slate-900">{emp.firstName} {emp.lastName}</p>
                                <p className="text-xs text-slate-400">{emp.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3"><Badge variant="navy">{ROLE_LBL[emp.role]}</Badge></td>
                          <td className="px-4 py-3 text-xs text-slate-600">{emp.nationality}</td>
                          <td className="px-4 py-3">
                            <span className={`font-mono text-xs ${ppWarn ? 'text-red-600 font-bold' : ''}`}>{emp.passportNumber}</span>
                            <p className={`text-xs mt-0.5 ${ppWarn ? 'text-red-600 font-semibold' : 'text-slate-400'}`}>{emp.passportExpiry}{ppWarn && ' ⚠'}</p>
                          </td>
                          <td className="px-4 py-3 text-xs">{emp.embarkDate}</td>
                          <td className="px-4 py-3 font-bold text-sm">{emp.scheduledDisembark}</td>
                          <td className="px-4 py-3">{hasFlight ? <Badge variant="success">✓ Réservé</Badge> : <Badge variant="danger">⚠ Manquant</Badge>}</td>
                          <td className="px-4 py-3">{hasHotel ? <Badge variant="success">✓ Réservé</Badge> : <Badge variant="warning">En attente</Badge>}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1.5">
                              <button onClick={() => setBookModal(emp)} className="px-2 py-1.5 bg-[#003087] text-white text-xs font-bold rounded-lg hover:bg-[#002266] transition-colors">✈</button>
                              <button onClick={() => setHotelModal(emp)} className="px-2 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700 transition-colors">🏨</button>
                              <button onClick={() => setCarModal(emp)} className="px-2 py-1.5 bg-amber-500 text-white text-xs font-bold rounded-lg hover:bg-amber-600 transition-colors">🚗</button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Équipe B — Statut préparation crew change */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span className="font-bold text-slate-900">Équipe B — Relève · Statut préparation crew change</span>
                  <Badge variant="info">Embarquement 24 Fév 08h00</Badge>
                </div>
                <div className="text-xs text-slate-500 font-semibold">Hôtels Dakar : <strong className="text-emerald-600">22–24 Fév</strong> · Héli : <strong className="text-[#003087]">24 Fév 08h00</strong></div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase">
                      {['#','Matricule','Nom & Prénom','Rôle','Base domicile','Vol domicile→DSS','Hôtel Dakar','Transfert','Héli→FPSO','Actions'].map(h => (
                        <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {teamB.map((emp, i) => {
                      const hasFlight = bookings.some(b => b.eid === emp.id && b.type === 'flight' && b.status === 'confirmed');
                      const hasHotel = bookings.some(b => b.eid === emp.id && b.type === 'hotel' && b.status === 'confirmed');
                      const hasCar = bookings.some(b => b.eid === emp.id && b.type === 'car' && b.status === 'confirmed');
                      const allReady = hasFlight && hasHotel;
                      return (
                        <tr key={emp.id} className={`hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0 ${allReady ? '' : 'bg-amber-50/30'}`}>
                          <td className="px-4 py-3 text-slate-400 text-xs font-mono">{i+1}</td>
                          <td className="px-4 py-3 font-mono text-xs text-slate-500">{emp.matricule}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Avatar firstName={emp.firstName} lastName={emp.lastName} team={emp.team} size={28} />
                              <div>
                                <p className="font-semibold text-slate-900">{emp.firstName} {emp.lastName}</p>
                                <p className="text-xs text-slate-400">{emp.nationality}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3"><Badge variant="success">{ROLE_LBL[emp.role]}</Badge></td>
                          <td className="px-4 py-3 text-xs text-slate-600">{emp.homeBase}</td>
                          <td className="px-4 py-3">{hasFlight ? <Badge variant="success">✓ Réservé</Badge> : <Badge variant="danger">⚠ Manquant</Badge>}</td>
                          <td className="px-4 py-3">{hasHotel ? <Badge variant="success">✓ 22-24 Fév</Badge> : <Badge variant="danger">⚠ Manquant</Badge>}</td>
                          <td className="px-4 py-3">{hasCar ? <Badge variant="success">✓ Organisé</Badge> : <Badge variant="warning">En attente</Badge>}</td>
                          <td className="px-4 py-3"><Badge variant="info">24 Fév 08h00</Badge></td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1.5">
                              {!hasFlight && <button onClick={() => setBookModal(emp)} className="px-2 py-1.5 bg-[#003087] text-white text-xs font-bold rounded-lg hover:bg-[#002266] transition-colors">✈</button>}
                              {!hasHotel && <button onClick={() => setHotelModal(emp)} className="px-2 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700 transition-colors">🏨</button>}
                              {!hasCar && <button onClick={() => setCarModal(emp)} className="px-2 py-1.5 bg-amber-500 text-white text-xs font-bold rounded-lg hover:bg-amber-600 transition-colors">🚗</button>}
                              {allReady && <span className="text-xs font-bold text-emerald-600">✓ Prêt</span>}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {tab === 'employees' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-slate-900" style={{fontFamily:'Space Grotesk,sans-serif'}}>Gestion du Personnel</h1>
                <p className="text-sm text-slate-500 mt-1">{employees.length} membres · Profils, certifications, réservations</p>
              </div>
              <button onClick={() => setAddModal(true)} className="px-4 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] shadow">+ Nouveau collaborateur</button>
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <input placeholder="Rechercher nom, matricule, rôle, département…" value={empSearch} onChange={e => setEmpSearch(e.target.value)}
                className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]/20 focus:border-[#003087] flex-1 min-w-48" />
              <div className="flex gap-2">
                {(['all','A','B']).map(t => (
                  <button key={t} onClick={() => setTeamFilter(t)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${teamFilter === t ? 'bg-[#003087] text-white border-[#003087]' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                    {t === 'all' ? 'Tous' : `Éq. ${t}`}
                  </button>
                ))}
              </div>
              <span className="text-sm text-slate-400">{filteredEmp.length} résultat(s)</span>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase">
                      {['','Matricule','Nom','Rôle','Département','Équipe','Statut','Base','Passeport','Classe vol','Billets','Actions'].map(h => (
                        <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmp.map(emp => {
                      const ppWarn = getDays(emp.passportExpiry) < 90;
                      const bkgCount = bookings.filter(b => b.eid === emp.id && b.status === 'confirmed').length;
                      const statusMap: Record<string, { variant: string; label: string }> = { offshore:{variant:'info',label:'En mer'}, onshore:{variant:'success',label:'Au repos'}, transit:{variant:'warning',label:'Transit'}, leave:{variant:'default',label:'Congé'} };
                      return (
                        <tr key={emp.id} className="hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
                          <td className="px-4 py-3"><Avatar firstName={emp.firstName} lastName={emp.lastName} team={emp.team} size={32} /></td>
                          <td className="px-4 py-3"><span className="font-mono text-xs text-slate-500">{emp.matricule}</span></td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-slate-900">{emp.firstName} {emp.lastName}</p>
                            <p className="text-xs text-slate-400">{emp.email}</p>
                          </td>
                          <td className="px-4 py-3"><Badge variant="navy">{ROLE_LBL[emp.role]}</Badge></td>
                          <td className="px-4 py-3"><span className="text-xs text-slate-600">{emp.department}</span></td>
                          <td className="px-4 py-3"><Badge variant={emp.team==='A'?'info':'success'}>Éq. {emp.team}</Badge></td>
                          <td className="px-4 py-3"><Badge variant={statusMap[emp.status].variant}>{statusMap[emp.status].label}</Badge></td>
                          <td className="px-4 py-3"><span className="text-xs">{emp.homeBase}</span></td>
                          <td className="px-4 py-3">
                            <span className={`font-mono text-xs ${ppWarn?'text-red-600 font-bold':''}`}>{emp.passportExpiry}</span>
                            {ppWarn && <p className="text-xs text-red-500">{getDays(emp.passportExpiry)}j ⚠</p>}
                          </td>
                          <td className="px-4 py-3"><Badge variant="gray">{CLASS_LBL[emp.bookingClass]}</Badge></td>
                          <td className="px-4 py-3">
                            {bkgCount > 0 ? <Badge variant="success">{bkgCount} confirmé(s)</Badge> : <span className="text-xs text-slate-400">—</span>}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <button onClick={() => setBookModal(emp)} title="Réserver vol" className="p-1.5 rounded-lg bg-[#003087]/10 text-[#003087] hover:bg-[#003087] hover:text-white transition-colors text-xs">✈</button>
                              <button onClick={() => setHotelModal(emp)} title="Réserver hôtel" className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors text-xs">🏨</button>
                              <button onClick={() => setCarModal(emp)} title="Louer véhicule" className="p-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-600 hover:text-white transition-colors text-xs">🚗</button>
                              <button onClick={() => setEditModal(emp)} title="Modifier" className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors text-xs">✏</button>
                              <button onClick={() => setDeleteModal(emp)} title="Supprimer" className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors text-xs">🗑</button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {filteredEmp.length === 0 && (
                <div className="py-16 text-center text-slate-400">
                  <p className="text-4xl mb-3">👥</p>
                  <p className="font-semibold">Aucun collaborateur trouvé</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── BOOKINGS ── */}
        {tab === 'bookings' && (
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-slate-900" style={{fontFamily:'Space Grotesk,sans-serif'}}>Réservations</h1>
                <p className="text-sm text-slate-500 mt-1">{bookings.length} réservations enregistrées</p>
              </div>
              <button onClick={() => setGroupModal(true)} className="px-4 py-2.5 rounded-xl bg-[#003087] text-white text-sm font-semibold hover:bg-[#002266] shadow">+ Nouvelle réservation groupe</button>
            </div>
            <div className="flex gap-2">
              {([['all','Toutes'],['confirmed','Confirmées'],['cancelled','Annulées']]).map(([f,l]) => (
                <button key={f} onClick={() => setBkgFilter(f)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${bkgFilter===f?'bg-[#003087] text-white border-[#003087]':'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                  {l}
                </button>
              ))}
            </div>
            {filteredBkg.length === 0 ? (
              <div className="bg-white rounded-2xl p-16 text-center border border-slate-100 shadow-sm">
                <p className="text-5xl mb-4">🎫</p>
                <p className="text-lg font-bold text-slate-900 mb-2">Aucune réservation</p>
                <p className="text-sm text-slate-400 mb-6">Utilisez les boutons ✈ 🏨 🚗 sur chaque collaborateur, ou la réservation de groupe.</p>
                <button onClick={() => setGroupModal(true)} className="px-6 py-3 bg-[#003087] text-white rounded-xl text-sm font-semibold hover:bg-[#002266]">+ Réservation de groupe</button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase">
                        {['Type','Passager','Détails','Date','Info','Montant','Réf.','Statut','Actions'].map(h => (
                          <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBkg.map(b => {
                        const typeIcon: Record<string,string> = { flight:'✈', hotel:'🏨', car:'🚗' };
                        const typeColor: Record<string,string> = { flight:'bg-blue-50 text-blue-700', hotel:'bg-emerald-50 text-emerald-700', car:'bg-amber-50 text-amber-700' };
                        return (
                          <tr key={b.id} className="hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
                            <td className="px-4 py-3">
                              <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm ${typeColor[b.type] || 'bg-slate-100 text-slate-600'}`}>{typeIcon[b.type] || '📋'}</span>
                            </td>
                            <td className="px-4 py-3">
                              <p className="font-semibold text-slate-900">{b.name}</p>
                              <p className="text-xs text-slate-400">{ROLE_LBL[b.role]} · Éq.{b.team}</p>
                            </td>
                            <td className="px-4 py-3">
                              {b.type === 'flight' && <><p className="font-bold">{b.fromCode || b.from || '—'} → {b.toCode || b.to || '—'}</p><p className="text-xs text-slate-400 mt-0.5">{b.airline}</p></>}
                              {b.type === 'hotel' && <><p className="font-bold">{b.hotelName || '—'}</p><p className="text-xs text-slate-400 mt-0.5">{b.hotelCity} · {b.roomType}</p></>}
                              {b.type === 'car' && <><p className="font-bold">{b.carModel || '—'}</p><p className="text-xs text-slate-400 mt-0.5">{b.carCompany} · {b.carCity}</p></>}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              {b.type === 'flight' && fmtDate(b.departDate)}
                              {b.type === 'hotel' && <><p>{fmtDate(b.checkin)}</p><p className="text-xs text-slate-400">→ {fmtDate(b.checkout)}</p></>}
                              {b.type === 'car' && <><p>{fmtDate(b.pickupDate)}</p><p className="text-xs text-slate-400">→ {fmtDate(b.returnDate)}</p></>}
                            </td>
                            <td className="px-4 py-3">
                              {b.type === 'flight' && <Badge variant="navy">{CLASS_LBL[b.cabinClass] || '—'}</Badge>}
                              {b.type === 'hotel' && <Badge variant="success">{b.nights} nuit(s)</Badge>}
                              {b.type === 'car' && <Badge variant="warning">{b.days} jour(s){b.withDriver ? ' + chauf.' : ''}</Badge>}
                            </td>
                            <td className="px-4 py-3"><span className="font-black text-[#003087]" style={{fontFamily:'Space Grotesk,sans-serif'}}>{b.amount > 0 ? fmtAmt(b.amount, b.currency) : '—'}</span></td>
                            <td className="px-4 py-3"><span className="font-mono text-xs text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">{b.duffelRef || b.bookingRef || '—'}</span></td>
                            <td className="px-4 py-3"><Badge variant={b.status==='confirmed'?'success':b.status==='cancelled'?'danger':'warning'}>{b.status==='confirmed'?'✓ Confirmé':b.status==='cancelled'?'✗ Annulé':'⏳ En attente'}</Badge></td>
                            <td className="px-4 py-3">
                              <button onClick={() => setViewBkgModal(b)} className="px-2.5 py-1.5 border border-slate-200 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-colors">Voir</button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── COMPLIANCE ── */}
        {tab === 'compliance' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900" style={{fontFamily:'Space Grotesk,sans-serif'}}>Conformité & Documents</h1>
              <p className="text-sm text-slate-500 mt-1">Passeports · Médical · HUET · BOSIET · Visas</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Urgents (<30j)',employees.filter(e=>getDays(e.passportExpiry)<30||getDays(e.medicalCertExpiry)<30).length,'bg-red-600 text-white'],
                ['< 60 jours',employees.filter(e=>{const d=Math.min(getDays(e.passportExpiry),getDays(e.medicalCertExpiry),getDays(e.huetCertExpiry));return d>=30&&d<60;}).length,'bg-amber-400 text-white'],
                ['< 90 jours',employees.filter(e=>{const d=Math.min(getDays(e.passportExpiry),getDays(e.medicalCertExpiry),getDays(e.huetCertExpiry));return d>=60&&d<90;}).length,'bg-amber-100 text-amber-800'],
                ['Tous conformes',employees.filter(e=>getDays(e.passportExpiry)>=90&&getDays(e.medicalCertExpiry)>=60&&getDays(e.huetCertExpiry)>=60).length,'bg-emerald-100 text-emerald-800'],
              ].map(([l,v,cls]) => (
                <div key={l} className={`rounded-2xl p-5 shadow-sm ${cls}`}>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-80 mb-2">{l}</p>
                  <p className="text-4xl font-black" style={{fontFamily:'Space Grotesk,sans-serif'}}>{v}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 font-bold text-slate-900">Statut certifications — Tous membres</div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase">
                      {['Personnel','Rôle','Éq.','Passeport','Médical','HUET','BOSIET','Visa','Statut global'].map(h => (
                        <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map(emp => {
                      const pp = getDays(emp.passportExpiry), med = getDays(emp.medicalCertExpiry), huet = getDays(emp.huetCertExpiry), bos = getDays(emp.bosietExpiry), vis = getDays(emp.visaExpiry);
                      function certBadge(d: number, warn: number, crit: number) {
                        if (d < 0) return <Badge variant="danger">Expiré</Badge>;
                        if (d < crit) return <Badge variant="danger">{d}j ⚠</Badge>;
                        if (d < warn) return <Badge variant="warning">{d}j</Badge>;
                        return <Badge variant="success">{d}j</Badge>;
                      }
                      const ok = pp >= 90 && med >= 60 && huet >= 60 && bos >= 60 && vis >= 30;
                      return (
                        <tr key={emp.id} className="hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Avatar firstName={emp.firstName} lastName={emp.lastName} team={emp.team} size={28} />
                              <div>
                                <p className="font-semibold">{emp.firstName} {emp.lastName}</p>
                                <p className="text-xs text-slate-400 font-mono">{emp.matricule}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3"><Badge variant="default">{ROLE_LBL[emp.role]}</Badge></td>
                          <td className="px-4 py-3"><Badge variant={emp.team==='A'?'info':'success'}>{emp.team}</Badge></td>
                          <td className="px-4 py-3"><div>{certBadge(pp,90,30)}<p className="text-xs text-slate-400 mt-0.5">{emp.passportExpiry}</p></div></td>
                          <td className="px-4 py-3"><div>{certBadge(med,60,30)}<p className="text-xs text-slate-400 mt-0.5">{emp.medicalCertExpiry}</p></div></td>
                          <td className="px-4 py-3"><div>{certBadge(huet,60,30)}<p className="text-xs text-slate-400 mt-0.5">{emp.huetCertExpiry}</p></div></td>
                          <td className="px-4 py-3"><div>{certBadge(bos,60,30)}<p className="text-xs text-slate-400 mt-0.5">{emp.bosietExpiry}</p></div></td>
                          <td className="px-4 py-3"><div>{certBadge(vis,30,14)}<p className="text-xs text-slate-400 mt-0.5">{emp.visaExpiry}</p></div></td>
                          <td className="px-4 py-3">{ok ? <Badge variant="success">✓ Conforme</Badge> : <Badge variant="danger">⚠ Action requise</Badge>}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── ANALYTICS ── */}
        {tab === 'analytics' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900" style={{fontFamily:'Space Grotesk,sans-serif'}}>Analytiques & Reporting</h1>
              <p className="text-sm text-slate-500 mt-1">KPIs logistiques · Coûts · Réservations · Historique cycles</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label:'Total réservations', val:bookings.length, icon:'🎫' },
                { label:'Vols confirmés', val:bookings.filter(b=>b.type==='flight'&&b.status==='confirmed').length, icon:'✈' },
                { label:'Hôtels confirmés', val:bookings.filter(b=>b.type==='hotel'&&b.status==='confirmed').length, icon:'🏨' },
                { label:'Véhicules confirmés', val:bookings.filter(b=>b.type==='car'&&b.status==='confirmed').length, icon:'🚗' },
              ].map((k,i) => (
                <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{k.label}</p>
                      <p className="text-3xl font-black mt-2" style={{fontFamily:'Space Grotesk,sans-serif'}}>{k.val}</p>
                    </div>
                    <span className="text-2xl">{k.icon}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Reporting des réservations (anciennement "Duffel") — maintenant avec données mockées */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <span className="font-bold text-slate-900">Reporting des réservations</span>
                <Badge variant="info">{bookings.filter(b=>b.status==='confirmed').length} confirmées</Badge>
              </div>
              {bookings.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <p className="text-3xl mb-3">📊</p>
                  <p className="text-sm font-semibold">Aucune réservation à afficher</p>
                  <p className="text-xs mt-1">Les réservations effectuées apparaîtront ici</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase">
                        {['Type','Passager','Détails','Date','Info','Montant','Réf. billet','Statut'].map(h => (
                          <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map(b => {
                        const typeIcon = { flight:'✈', hotel:'🏨', car:'🚗' };
                        return (
                          <tr key={b.id} className="hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
                            <td className="px-4 py-3 text-base">{typeIcon[b.type as keyof typeof typeIcon] || '📋'}</td>
                            <td className="px-4 py-3">
                              <p className="font-semibold text-slate-900">{b.name}</p>
                              <p className="text-xs text-slate-400">{ROLE_LBL[b.role]} · Éq.{b.team}</p>
                            </td>
                            <td className="px-4 py-3">
                              {b.type === 'flight' && <><p className="font-bold">{b.fromCode || '—'} → {b.toCode || '—'}</p><p className="text-xs text-slate-400">{b.airline}</p></>}
                              {b.type === 'hotel' && <><p className="font-bold">{b.hotelName || '—'}</p><p className="text-xs text-slate-400">{b.hotelCity}</p></>}
                              {b.type === 'car' && <><p className="font-bold">{b.carModel || '—'}</p><p className="text-xs text-slate-400">{b.carCompany}</p></>}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              {fmtDate(b.departDate || b.checkin || b.pickupDate)}
                            </td>
                            <td className="px-4 py-3">
                              {b.type === 'flight' && <Badge variant="navy">{CLASS_LBL[b.cabinClass] || '—'}</Badge>}
                              {b.type === 'hotel' && <Badge variant="success">{b.nights}n · {b.roomType?.substring(0,12)}</Badge>}
                              {b.type === 'car' && <Badge variant="warning">{b.days}j{b.withDriver ? '+chauf' : ''}</Badge>}
                            </td>
                            <td className="px-4 py-3"><span className="font-black text-[#003087]" style={{fontFamily:'Space Grotesk,sans-serif'}}>{b.amount > 0 ? fmtAmt(b.amount, b.currency) : '—'}</span></td>
                            <td className="px-4 py-3"><span className="font-mono text-xs text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">{b.duffelRef || b.bookingRef || '—'}</span></td>
                            <td className="px-4 py-3"><Badge variant={b.status==='confirmed'?'success':b.status==='cancelled'?'danger':'warning'}>{b.status==='confirmed'?'✓ Confirmé':b.status==='cancelled'?'✗ Annulé':'⏳ En attente'}</Badge></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                <p className="font-bold text-slate-900 mb-4" style={{fontFamily:'Space Grotesk,sans-serif'}}>Coûts moyens par profil</p>
                {[{role:'Manager',avg:1350000},{role:'Ingénieur',avg:980000},{role:'Superviseur',avg:820000},{role:'Technicien',avg:540000}].map(item => (
                  <div key={item.role} className="mb-4">
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-semibold">{item.role}</span>
                      <span className="text-slate-500 font-mono text-xs">{fmtAmt(item.avg)}</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#003087] to-[#0055cc]" style={{ width:`${(item.avg/1350000)*100}%`, transition:'width 0.8s ease' }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                <p className="font-bold text-slate-900 mb-4" style={{fontFamily:'Space Grotesk,sans-serif'}}>Historique cycles récents</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs font-bold text-slate-400 uppercase">
                        <th className="text-left pb-2">Cycle</th>
                        <th className="text-left pb-2">Période</th>
                        <th className="text-left pb-2">Pax</th>
                        <th className="text-left pb-2">OTD</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[{c:47,p:'28 Jan – 25 Fév 2026',pax:40,otd:94},{c:46,p:'31 Déc – 28 Jan 2026',pax:40,otd:92},{c:45,p:'3 Déc – 31 Déc 2025',pax:38,otd:97},{c:44,p:'5 Nov – 3 Déc 2025',pax:40,otd:88}].map(row => (
                        <tr key={row.c} className="border-t border-slate-100">
                          <td className="py-2.5 font-black text-[#003087]" style={{fontFamily:'Space Grotesk,sans-serif'}}>#{row.c}</td>
                          <td className="py-2.5 text-xs text-slate-500">{row.p}</td>
                          <td className="py-2.5">{row.pax}</td>
                          <td className="py-2.5"><Badge variant={row.otd>=95?'success':row.otd>=90?'warning':'danger'}>{row.otd}%</Badge></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── MODALS ── */}
      <AnimatePresence>
        {addModal && <EmployeeFormModal onSave={addEmployee} onClose={() => setAddModal(false)} allEmployees={employees} />}
        {editModal && <EmployeeFormModal initial={editModal} onSave={updateEmployee} onClose={() => setEditModal(null)} allEmployees={employees} />}
        {deleteModal && <DeleteModal employee={deleteModal} onConfirm={() => deleteEmployee(deleteModal.id)} onClose={() => setDeleteModal(null)} />}
        {bookModal && <IndividualBookingModal employee={bookModal} onClose={() => setBookModal(null)} onBooked={b => { addBooking(b); setBookModal(null); }} />}
        {hotelModal && <HotelBookingModal employee={hotelModal} onClose={() => setHotelModal(null)} onBooked={b => { addBooking(b); setHotelModal(null); }} />}
        {carModal && <CarBookingModal employee={carModal} onClose={() => setCarModal(null)} onBooked={b => { addBooking(b); setCarModal(null); }} />}
        {groupModal && <GroupBookingModal employees={employees} onClose={() => setGroupModal(false)} onBooked={bkgs => { addBookings(bkgs); setGroupModal(false); }} />}
        {viewBkgModal && <ViewOrderModal booking={viewBkgModal} employees={employees} onClose={() => setViewBkgModal(null)} onCancel={id => { cancelBooking(id); setViewBkgModal(null); }} />}
      </AnimatePresence>
    </div>
  );
}