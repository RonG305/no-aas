
export const fetcher = async (url: string, method: string, options?: RequestInit) => {
    const response =  await fetch(url, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        },
        ...options,
    });

    if (!response.ok) {
        throw new Error(`Error fetching data from ${url}: ${response.statusText}`);
    }

    const responseData = await response.json();

    return responseData;
}