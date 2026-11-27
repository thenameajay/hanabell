import { useState, useCallback } from 'react';
import { ChevronDown, Send, Settings, Terminal, Maximize2, Minimize2, Box, FileText, X, Plus, Search } from 'lucide-react';
import '../Styles/ApiTester.css';

const KeyValueSection = ({ title, icon, data, onAdd, onRemove, onChange }) => (
    <div className="key-value-section">
        <div className="section-header">
            <div className="section-header-name">
                {icon}
                <span className="section-title">{title}</span>
            </div>
        </div>
        <div className="key-value-list">
            {data.map((row, index) => (
                <div key={index} className="key-value-row">
                    <input
                        type="text"
                        placeholder="Key"
                        value={row.key}
                        onChange={(e) => onChange(index, 'key', e.target.value)}
                        className="input-field"
                    />
                    <input
                        type="text"
                        placeholder="Value"
                        value={row.value}
                        onChange={(e) => onChange(index, 'value', e.target.value)}
                        className="input-field"
                    />
                    <button
                        type="button"
                        onClick={() => onRemove(index)}
                        className="remove-button"
                        disabled={data.length === 1 && !row.key && !row.value}
                    >
                        <X className="remove-icon" />
                    </button>
                </div>
            ))}
            <button
                type="button"
                onClick={onAdd}
                className="add-row-button"
            >
                <Plus className="add-icon" />
            </button>
        </div>
    </div>
);

export default function ApiTester() {
    // State for the API request
    const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/posts/1');
    const [method, setMethod] = useState('GET');
    const [headers, setHeaders] = useState([{ key: '', value: '' }]);
    const [queryParams, setQueryParams] = useState([{ key: '', value: '' }]);
    const [body, setBody] = useState('{\n  "title": "foo",\n  "body": "bar",\n  "userId": 1\n}');
    const [isReqBodyExpand, setIsReqBodyExpand] = useState(false);

    // State for the API response
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [error, setError] = useState(null);
    const [responseHeaders, setResponseHeaders] = useState([]);
    const [responseTab, setResponseTab] = useState('body'); // 'body' or 'headers'
    const [copiedTab, setCopiedTab] = useState(null);

    // Available HTTP methods, limited to GET and POST
    const methods = ['GET', 'POST'];

    // Determines which sections to show based on the method
    const showBody = method === 'POST';
    const showQueryParams = method === 'GET';

    // Memoized callback functions for headers and query parameters
    const handleHeadersChange = useCallback(
        (index, field, value) => {
            const newArray = [...headers];
            newArray[index][field] = value;
            setHeaders(newArray);
        },
        [headers]
    );

    const handleQueryParamsChange = useCallback(
        (index, field, value) => {
            const newArray = [...queryParams];
            newArray[index][field] = value;
            setQueryParams(newArray);
        },
        [queryParams]
    );

    const addHeaderRow = useCallback(() => {
        setHeaders((currentHeaders) => [...currentHeaders, { key: '', value: '' }]);
    }, []);

    const removeHeaderRow = useCallback((index) => {
        setHeaders((currentHeaders) => currentHeaders.filter((_, i) => i !== index));
    }, []);

    const addQueryParamRow = useCallback(() => {
        setQueryParams((currentParams) => [...currentParams, { key: '', value: '' }]);
    }, []);

    const removeQueryParamRow = useCallback((index) => {
        setQueryParams((currentParams) => currentParams.filter((_, i) => i !== index));
    }, []);

    /**
     * Clears the response state.
     */
    const clearResponse = () => {
        setResponse(null);
        setError(null);
        setResponseHeaders([]);
    };

    /**
     * Handles the form submission and makes the API call.
     * This function is also memoized with useCallback.
     */
    const sendRequest = useCallback(async (e) => {
        e.preventDefault();
        clearResponse();
        setLoading(true);
        setError(null);
        setResponseTab('body');

        const requestOptions = {
            method,
            headers: headers.reduce((acc, current) => {
                if (current.key && current.value) {
                    acc[current.key] = current.value;
                }
                return acc;
            }, {}),
        };

        let fullUrl = url;
        if (showQueryParams) {
            const params = new URLSearchParams();
            queryParams.forEach(param => {
                if (param.key && param.value) {
                    params.append(param.key, param.value);
                }
            });
            const queryString = params.toString();
            if (queryString) {
                fullUrl = `${url}?${queryString}`;
            }
        }

        if (showBody && body) {
            try {
                requestOptions.body = JSON.stringify(JSON.parse(body));
                requestOptions.headers['Content-Type'] = 'application/json';
            } catch (err) {
                setError('Invalid JSON in request body.');
                setLoading(false);
                return;
            }
        }

        try {
            const response = await fetch(fullUrl, requestOptions);

            // Get response headers
            const responseHeadersObject = {};
            response.headers.forEach((value, key) => {
                responseHeadersObject[key] = value;
            });
            setResponseHeaders(Object.entries(responseHeadersObject));

            // Attempt to get JSON, if not, get text
            let data;
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                data = await response.json();
            } else {
                data = await response.text();
            }

            setResponse({
                status: response.status,
                statusText: response.statusText,
                data: data,
            });
        } catch (err) {
            setError(`Network Error: ${err.message}`);
        } finally {
            setLoading(false);
        }
    }, [method, headers, url, showQueryParams, queryParams, showBody, body]);

    const copyToclipboard = async (data, tab) => {
        try {
            await navigator.clipboard.writeText(String(data));
            setCopiedTab(tab);
            setTimeout(() => setCopiedTab(null), 1000);
        } catch (error) {
            console.error("Failed to copy:", error);
        }
    };


    return (
        <div className="api-tester-container">
            <div className="api-tester-card">
                <h1 className="main-title">API Tester</h1>

                <form onSubmit={sendRequest} className="request-form">
                    {/* URL and Method Input */}
                    <div className="url-input-group">
                        {/* Method Dropdown */}
                        <div className="method-dropdown-wrapper">
                            <select
                                value={method}
                                onChange={(e) => setMethod(e.target.value)}
                                className="method-dropdown"
                            >
                                {methods.map((m) => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </select>
                            <div className="method-dropdown-icon">
                                <ChevronDown className="dropdown-icon" />
                            </div>
                        </div>

                        {/* URL Input */}
                        <input
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            className="url-input-field"
                            placeholder="Enter API URL"
                            required
                        />

                        {/* Send Button */}
                        <button
                            type="submit"
                            className="send-button"
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="loading-spinner" />
                            ) : (
                                <>
                                    <Send className="send-icon" />
                                    Send
                                </>
                            )}
                        </button>
                    </div>

                    {/* Request Options Section */}
                    <div className="request-options-vertical">
                        {/* Headers Section */}
                        <KeyValueSection
                            title="Headers"
                            icon={<Settings className="icon" />}
                            data={headers}
                            onAdd={addHeaderRow}
                            onRemove={removeHeaderRow}
                            onChange={handleHeadersChange}
                        />

                        {/* Query Parameters Section (Conditionally Rendered) */}
                        {showQueryParams && (
                            <KeyValueSection
                                title="Query Parameters"
                                icon={<Search className="icon" />}
                                data={queryParams}
                                onAdd={addQueryParamRow}
                                onRemove={removeQueryParamRow}
                                onChange={handleQueryParamsChange}
                            />
                        )}

                        {/* Body Section (Conditionally Rendered) */}
                        {showBody && (
                            <div className={`body-section expand-${isReqBodyExpand ? 'active' : 'disabled'}`}>
                                <div className="section-header">
                                    <div className="section-header-name">
                                        <Box className="icon" />
                                        <span className="section-title">Body (JSON)</span>
                                    </div>
                                    <button
                                        type="button"
                                        className="expand-btn"
                                        onClick={() => setIsReqBodyExpand(!isReqBodyExpand)}
                                    >
                                        {
                                            isReqBodyExpand ? <Maximize2 className="icon" />
                                                : <Minimize2 className="icon" />
                                        }
                                    </button>
                                </div>
                                <textarea
                                    value={body}
                                    onChange={(e) => setBody(e.target.value)}
                                    className="body-textarea"
                                    placeholder="Enter JSON body here..."
                                />
                            </div>
                        )}
                    </div>
                </form>

                {/* Response Display */}
                <div className="response-display">
                    <div className="response-header">
                        <h2 className="response-title">
                            <Terminal className="icon" /> Response
                        </h2>
                        {response && (
                            <div className="response-status">
                                <span className={`response-status-badge ${response.status >= 200 && response.status < 300 ? 'success' : 'failure'
                                    }`}>
                                    Status: {response.status}
                                </span>
                            </div>
                        )}
                    </div>

                    {loading && (
                        <div className="loading-indicator">
                            <div className="loading-spinner-lg" />
                        </div>
                    )}

                    {error && (
                        <div className="error-message">
                            <h3>Error</h3>
                            <p>{error}</p>
                        </div>
                    )}

                    {response && (
                        <div className="response-tabs-container">
                            <div className="response-tabs">
                                <button
                                    className={`tab-button ${responseTab === 'body' ? 'active' : ''}`}
                                    onClick={() => setResponseTab('body')}
                                    onDoubleClick={() => copyToclipboard(typeof response.data === 'object'
                                        ? JSON.stringify(response.data, null, 2)
                                        : response.data, 'body')}
                                >
                                    <Box className="tab-icon" /> {copiedTab === 'body' ? 'Copied' : 'Body'}
                                </button>
                                <button
                                    className={`tab-button ${responseTab === 'headers' ? 'active' : ''}`}
                                    onClick={() => setResponseTab('headers')}
                                    onDoubleClick={() => copyToclipboard(JSON.stringify(Object.fromEntries(responseHeaders), null, 2), 'headers')}
                                >
                                    <FileText className="tab-icon" /> {copiedTab === 'headers' ? 'Copied' : 'Headers'}
                                </button>
                            </div>

                            <div className="response-tab-content">
                                {responseTab === 'body' && (
                                    <div className="code-box">
                                        <pre className="code-block">
                                            {typeof response.data === 'object'
                                                ? JSON.stringify(response.data, null, 2)
                                                : response.data}
                                        </pre>
                                    </div>
                                )}
                                {responseTab === 'headers' && (
                                    <div className="code-box">
                                        {responseHeaders.length > 0 ? (
                                            <pre className="code-block">
                                                {JSON.stringify(Object.fromEntries(responseHeaders), null, 2)}
                                            </pre>
                                        ) : (
                                            <p className="no-content-message">No response headers.</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
