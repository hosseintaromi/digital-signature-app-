# Fanar PKE SDK Mock Server

A local Express mock server that simulates the REST API described in `Fanar_PKE_SDK_Signature_Functionalitis_v1.0_4031004.pdf`.

## Requirements

- Node.js 18+

## Setup

```bash
npm install
```

Create a `.env` file (optional):

```bash
PORT=4000
```

## Run

```bash
npm start
```

Server runs at http://localhost:4000

## Endpoints

- GET `/api/v1/token/:tokenType/slots`
- POST `/api/v1/token/:tokenType/aliases/:slotId`
- POST `/api/v1/token/:tokenType/certificates/:slotId`
- POST `/api/v1/token/:tokenType/sign/pdf`
- POST `/api/v1/token/:tokenType/sign/raw`
- POST `/api/v1/token/:tokenType/certificate`

All endpoints return JSON and simulate ~500ms latency.

## Examples

```bash
curl http://localhost:4000/api/v1/token/usb/slots
```

```bash
curl -X POST http://localhost:4000/api/v1/token/usb/aliases/1 \
  -H 'Content-Type: application/json' \
  -d '{"pin":"1234"}'
```

```bash
curl -X POST http://localhost:4000/api/v1/token/usb/sign/raw \
  -H 'Content-Type: application/json' \
  -d '{"dataToBeSigned":"SGVsbG8=","slotId":1,"keyAlias":"SelfSigned"}'
```
