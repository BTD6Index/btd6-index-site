const STATUS_MESSAGES = {
    400: 'The server rejected the submission as invalid',
    401: 'You are not logged in or your session has expired; please log in again',
    403: 'You do not have permission to do this',
    404: 'The submission endpoint could not be found',
    409: 'This conflicts with an existing entry',
    413: 'The upload is too large; please reduce the size or number of attached files and try again',
    429: 'Too many requests; please wait a moment and try again',
    500: 'The server encountered an internal error',
    502: 'The server is temporarily unreachable (bad gateway); please try again later',
    503: 'The server is temporarily unavailable; please try again later',
    504: 'The server took too long to respond; please try again later',
};

function describeStatus(res) {
    const base = STATUS_MESSAGES[res.status]
        ?? `The server responded with an unexpected status${res.statusText ? ` (${res.statusText})` : ''}`;
    return `${base} [HTTP ${res.status}]`;
}

// Parses a JSON response from an upload/submission endpoint. Throws an Error with
// a descriptive message if the request failed, the response is not JSON (e.g. an
// HTML error page from the proxy), or the JSON contains an `error` field.
export default async function parseUploadResponse(res) {
    const text = await res.text();
    let json;
    try {
        json = JSON.parse(text);
    } catch {
        throw new Error(res.ok
            ? `The server returned a malformed response [HTTP ${res.status}]`
            : describeStatus(res));
    }
    if (json !== null && typeof json === 'object' && 'error' in json) {
        throw new Error(res.ok ? String(json.error) : `${json.error} [HTTP ${res.status}]`);
    }
    if (!res.ok) {
        throw new Error(describeStatus(res));
    }
    return json;
}
