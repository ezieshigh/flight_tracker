export interface Flight {
  id: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  departureTimeZone: string;
  arrivalTimeZone: string;
  departureCity: string;
  departureCode: string;
  arrivalCity: string;
  arrivalCode: string;
}

const MOCK_FLIGHTS: Flight[] = [
  {
    id: '1',
    flightNumber: 'BA123',
    departureTime: '2025-05-01 14:30',
    arrivalTime: '2025-05-01 16:45',
    departureTimeZone: 'Europe/London',
    arrivalTimeZone: 'Europe/Paris',
    departureCity: 'London',
    departureCode: 'LHR',
    arrivalCity: 'Paris',
    arrivalCode: 'CDG',
  },
  {
    id: '2',
    flightNumber: 'AA999',
    departureTime: '2025-06-15 09:00',
    arrivalTime: '2025-06-15 17:30',
    departureTimeZone: 'America/New_York',
    arrivalTimeZone: 'Europe/London',
    departureCity: 'New York',
    departureCode: 'JFK',
    arrivalCity: 'London',
    arrivalCode: 'LHR',
  },
  {
    id: '3',
    flightNumber: 'JL404',
    departureTime: '2025-11-20 11:00',
    arrivalTime: '2025-11-21 05:30',
    departureTimeZone: 'Asia/Tokyo',
    arrivalTimeZone: 'America/Los_Angeles',
    departureCity: 'Tokyo',
    departureCode: 'HND',
    arrivalCity: 'Los Angeles',
    arrivalCode: 'LAX',
  },
  {
    id: '4',
    flightNumber: 'AF001',
    departureTime: '2025-08-10 08:00',
    arrivalTime: '2025-08-10 10:30',
    departureTimeZone: 'Europe/Paris',
    arrivalTimeZone: 'America/New_York',
    departureCity: 'Paris',
    departureCode: 'CDG',
    arrivalCity: 'New York',
    arrivalCode: 'JFK',
  },
];

export async function searchFlights(flightNumber: string): Promise<Flight[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!flightNumber.trim()) {
        resolve([]);
        return;
      }
      const results = MOCK_FLIGHTS.filter((flight) =>
        flight.flightNumber.toLowerCase().includes(flightNumber.toLowerCase())
      );
      resolve(results);
    }, 800); // Simulated delay
  });
}
