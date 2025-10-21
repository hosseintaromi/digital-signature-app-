const crypto = require("crypto");

function getMockSlots(tokenType) {
  return [
    { slotId: 1, name: "ePass3003AutoTest" },
    { slotId: 2, name: "ePass3003Auto" },
  ];
}

function getMockAliases({ tokenType, slotId, pin }) {
  return [
    "CN=SelfSigned 08ade03b-760b-4edf-9e58-62fa8fd9ce79",
    "pishgaman.RA[2594932124]'s General Governmental Intermediate Silver CA-G3 ID",
  ];
}

function getMockCertificates({ tokenType, slotId }) {
  return [
    {
      aliasName: "SelfSigned",
      certificateCommonName:
        "CN=SelfSigned 08ade03b-760b-4edf-9e58-62fa8fd9ce79",
      serialNumber: "3F:AF:92:10:45:11",
      issuerCommonName: "CN=SelfSigned",
      validFrom: "2024-01-01T00:00:00Z",
      validTo: "2026-01-01T00:00:00Z",
    },
    {
      aliasName: "GovIntermediate",
      certificateCommonName:
        "pishgaman.RA[2594932124]'s General Governmental Intermediate Silver CA-G3 ID",
      serialNumber: "5A:BE:61:22:7C:9D",
      issuerCommonName: "CN=GovIntermediate",
      validFrom: "2024-06-01T00:00:00Z",
      validTo: "2027-06-01T00:00:00Z",
    },
  ];
}

function getMockSignedPdf({ tokenType, slotId, keyAlias, dataToBeSigned }) {
  const header = "JVBERi0xLjQK";
  const body = Buffer.from(
    "Signed PDF for " + keyAlias + " on slot " + slotId
  ).toString("base64");
  return header + body;
}

function getMockRawSignature({ tokenType, slotId, keyAlias, dataToBeSigned }) {
  return "MEUCIE4S3ahc5yF7h1m5F0M3kF2m2m9+uF+ZkH0T8n1q4oI9AiEAqf2xkQp3S0p2Y0G3w6c2OQ0Z7G3pM1vO2nZbL6x9qQw=";
}

function getMockCertificate({ tokenType, keyAlias, slotId }) {
  const certificate = Buffer.from(
    "Mock certificate for " + keyAlias + " on slot " + slotId
  ).toString("base64");
  return {
    certificate,
    aliasName: keyAlias,
    certificateCommonName: "CN=" + keyAlias,
  };
}

module.exports = {
  getMockSlots,
  getMockAliases,
  getMockCertificates,
  getMockSignedPdf,
  getMockRawSignature,
  getMockCertificate,
};
