//Vamos a generar un codigo de identificacion para el ticket.
import {randomUUID} from "node:crypto"
export const generateTicketCode = ()=>{
    return `TCK-${randomUUID().toUpperCase()}`
}