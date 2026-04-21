export type Trip = {
    id: number
    origin: string
    destination: string
    time: string
    price: number
  }
  
  export type Ticket = {
    id: number
    trip: Trip
    status: string
    qrCode: string
  }
  