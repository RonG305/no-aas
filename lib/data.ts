import { fetcher } from "@/api/fetcher"

const BASE_URL="https://naas.isalman.dev/no"

export async function getRandomReason(): Promise<string> {
    const response = await fetcher(BASE_URL, 'GET')
    if (response && response.reason) {
        return response.reason
    }
    return 'Could not fetch a reason at this time.'
}