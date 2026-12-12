const baseURL = 'http://localhost:3000'

async function request(path, options = {}) {
    const response = await fetch(`${baseURL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    })

    if (!response.ok) {
        throw new Error(`Falha na requisição (${response.status})`)
    }

    return { data: await response.json() }
}

const api = {
    get: (path) => request(path),
    post: (path, data) => request(path, {
        method: 'POST',
        body: JSON.stringify(data),
    }),
}

export default api