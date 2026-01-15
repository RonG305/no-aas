import { fetcher } from "@/api/fetcher"

export async function getRandomReason(): Promise<string> {
    const response = await fetcher(process.env.NEXT_PUBLIC_API_URL!, 'GET')
    if (response && response.reason) {
        return response.reason
    }
    return 'Could not fetch a reason at this time.'
}