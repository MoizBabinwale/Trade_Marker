import { applications, hearings, proceedings, publications } from '../data/mockData'

const wait = (data) => new Promise((resolve) => setTimeout(() => resolve(data), 220))

export const getApplicationStatus = (applicationNumber) => wait(applications.find((item) => item.id === applicationNumber) || applications[0])
export const getApplicationDetails = (id) => wait(applications.find((item) => item.id === id) || applications[0])
export const getProceedings = (applicationNumber) => wait({ application: getApplicationStatus(applicationNumber), events: proceedings })
export const getHearings = () => wait(hearings)
export const getPublications = () => wait(publications)
export const submitApplication = (applicationData) => wait({ ...applicationData, id: `TM-2026-${String(Date.now()).slice(-6)}`, status: 'Filed' })

// Replace these mock functions with Axios calls to the backend adapter when the real API is ready.
export const trademarkApi = { getApplicationStatus, getApplicationDetails, getProceedings, getHearings, getPublications, submitApplication }
