import { fetcher } from "@/api/fetcher"

const BASE_URL=""

export async function getRandomReason(): Promise<string> {
    const response = await fetcher("http://naas.isalman.dev/no", 'GET')
    if (response && response.reason) {
        return response.reason
    }
    return 'Could not fetch a reason at this time.'
}