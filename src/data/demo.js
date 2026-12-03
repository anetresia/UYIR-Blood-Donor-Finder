import { today } from '../utils/date.js'
export const groups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
export const districts = 'Colombo,Gampaha,Kalutara,Kandy,Matale,Nuwara Eliya,Galle,Matara,Hambantota,Jaffna,Kilinochchi,Mannar,Mullaitivu,Vavuniya,Trincomalee,Batticaloa,Ampara,Kurunegala,Puttalam,Anuradhapura,Polonnaruwa,Badulla,Monaragala,Ratnapura,Kegalle'.split(',')
const names = 'Amaya Perera,Nilan Fernando,Tharushi Silva,Arun Kumar,Hasini Jayasuriya,Ishan De Mel,Sarani Wickrama,Malith Rodrigo,Nethmi Dias,Iniya Selvan,Kavin Rajan,Rehana Nazeer,Nivetha Nathan,Sanjay Siva,Aisha Faleel,Meera Ganesan,Rifka Hameed,Devon Herath,Nimasha Peiris,Ruwan Banda,Anuki Senanayake,Shehan Ekanayake'.split(',')
const cities = 'Dehiwala,Negombo,Panadura,Peradeniya,Dambulla,Hatton,Hikkaduwa,Weligama,Tangalle,Nallur,Pallai,Pesalai,Puthukudiyiruppu,Cheddikulam,Kinniya,Eravur,Kalmunai,Kuliyapitiya,Chilaw,Kekirawa,Hingurakgoda,Bandarawela'.split(',')
export const donors = names.map((name, i) => ({ id: 'd'+i, name, group: groups[i % 8], district: districts[i], city: cities[i], available: i % 4 !== 3 }))
export const accounts = {
  donor: { role: 'donor', name: donors[0].name, email: 'donor@example.test' },
  requester: { role: 'requester', name: 'Samara Jayasinghe', email: 'requester@example.test' }
}
export const demoPassword = 'UyirDemo2026!'
const clinics = 'Lotus Grove,Cedar Bridge,Bayline,Silver Fern,Blue Acacia,Starwell,Green Harbour,Palm Terrace,Riverbend,Sunbird'.split(',')
export const requests = clinics.map((clinic, i) => ({
  id: 'r'+i, group: groups[(i + 6) % 8], district: districts[[0,3,9,22,23,24,5,15,17,6][i]], hospital: clinic + ' Hospital',
  date: today(i+2), units: i % 3 + 1, urgency: ['High','Standard','Priority'][i % 3],
  status: i===9 ? 'Closed' : 'Active', owned: i >= 6,
  description: 'Fictional hospital request for the UYIR workflow demonstration.'
}))
export const initialState = () => ({
  available: true, requests, contacts: {}, responses: {r0: {status:'Pending', consent:false}, r1: {status:'Pending', consent:false}, r6: {status:'Pending',consent:false}, r7: {status:'Accepted',consent:false}},
  names: {}, notifications: [{id:'welcome-d', role:'donor', text:'Your demo donor profile is ready.', read:false}, {id:'welcome-r', role:'requester', text:'Your demo requester workspace is ready.', read:false}]
})
