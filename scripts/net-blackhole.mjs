import http from 'node:http'
import https from 'node:https'
import net from 'node:net'
import tls from 'node:tls'
import dgram from 'node:dgram'
import dns from 'node:dns'

function deny(api) {
  return () => {
    const err = new Error(`EOFFLINE_VIOLATION: outbound network call blocked (${api})`)
    err.code = 'EOFFLINE_VIOLATION'
    throw err
  }
}

http.request = deny('http.request')
http.get = deny('http.get')
https.request = deny('https.request')
https.get = deny('https.get')
net.connect = deny('net.connect')
net.createConnection = deny('net.createConnection')
tls.connect = deny('tls.connect')
dgram.createSocket = deny('dgram.createSocket')
dns.lookup = deny('dns.lookup')
dns.resolve = deny('dns.resolve')
if (typeof globalThis.fetch === 'function') globalThis.fetch = deny('globalThis.fetch')
