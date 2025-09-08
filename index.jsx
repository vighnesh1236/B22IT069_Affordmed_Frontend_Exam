import { useState } from 'react'

export default function UrlTable() {
  // Example data and state
  const [filtered, setFiltered] = useState([
    { code: 'abc123', longUrl: 'https://example.com', clicks: 10, createdAt: Date.now() }
    // ...add more items as needed
  ])
  const base = window.location.origin
  const [copied, setCopied] = useState(null)

  function copy(shortUrl) {
    navigator.clipboard.writeText(shortUrl)
    setCopied(shortUrl)
    setTimeout(() => setCopied(null), 1500)
  }

  function remove(code) {
    setFiltered(filtered.filter(item => item.code !== code))
  }

  return (
    <div>
      <div>
        <table>
          <tbody>
            {filtered.map(item => {
              const shortUrl = `${base}/r/${item.code}`
              return (
                <tr key={item.code} className="border-t border-slate-100 align-top">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <a className="text-sky-700 hover:underline" href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
                  </td>
                  <td className="px-4 py-3 max-w-[420px] overflow-hidden text-ellipsis">
                    <a className="text-slate-700 hover:underline" href={item.longUrl} target="_blank" rel="noreferrer">{item.longUrl}</a>
                  </td>
                  <td className="px-4 py-3">{item.clicks || 0}</td>
                  <td className="px-4 py-3">{new Date(item.createdAt).toLocaleString()}</td>
                  <td className="px-4 py-3 whitespace-nowrap space-x-2">
                    <button
                      onClick={() => copy(shortUrl)}
                      className="rounded-lg border px-3 py-1 hover:bg-slate-50"
                    >{copied === shortUrl ? 'Copied!' : 'Copy'}</button>
                    <a
                      href={item.longUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border px-3 py-1 hover:bg-slate-50"
                    >Visit</a>
                    <button
                      onClick={() => remove(item.code)}
                      className="rounded-lg border px-3 py-1 hover:bg-rose-50"
                    >Delete</button>
                  </td>
                </tr>l
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="text-slate-500 text-xs">Note: This demo stores data in your browser only. Clearing site data will reset the list.</p>
    </div>
  ) 
} 