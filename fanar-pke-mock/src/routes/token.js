const express = require("express");
const router = express.Router();
const {
  getMockSlots,
  getMockAliases,
  getMockCertificates,
  getMockSignedPdf,
  getMockRawSignature,
  getMockCertificate,
} = require("../utils/mockData");

router.get("/token/:tokenType/slots", (req, res) => {
  const { tokenType } = req.params;
  const data = getMockSlots(tokenType);
  res.status(200).json({ slotList: data });
});

router.post("/token/:tokenType/aliases/:slotId", (req, res) => {
  const { tokenType, slotId } = req.params;
  const { pin } = req.body || {};
  const data = getMockAliases({ tokenType, slotId, pin });
  res.status(200).json({ aliasList: data });
});

router.post("/token/:tokenType/certificates/:slotId", (req, res) => {
  const { tokenType, slotId } = req.params;
  const data = getMockCertificates({ tokenType, slotId });
  res.status(200).json({ certificates: data });
});

router.post("/token/:tokenType/sign/pdf", (req, res) => {
  const { tokenType } = req.params;
  const { dataToBeSigned, slotId, keyAlias } = req.body || {};
  if (!dataToBeSigned || !slotId || !keyAlias) {
    return res
      .status(400)
      .json({ error: "dataToBeSigned, slotId and keyAlias are required" });
  }
  const signedPdf = getMockSignedPdf({
    tokenType,
    slotId,
    keyAlias,
    dataToBeSigned,
  });
  res.status(200).json({ signedPdf });
});

router.post("/token/:tokenType/sign/raw", (req, res) => {
  const { tokenType } = req.params;
  const { dataToBeSigned, slotId, keyAlias } = req.body || {};
  if (!dataToBeSigned) {
    return res.status(400).json({ error: "dataToBeSigned is required" });
  }
  const signatureValue = getMockRawSignature({
    tokenType,
    slotId,
    keyAlias,
    dataToBeSigned,
  });
  res.status(200).json({ signatureValue });
});

router.post("/token/:tokenType/certificate", (req, res) => {
  const { tokenType } = req.params;
  const { keyAlias, slotId } = req.body || {};
  if (!keyAlias || !slotId) {
    return res.status(400).json({ error: "keyAlias and slotId are required" });
  }
  const cert = getMockCertificate({ tokenType, keyAlias, slotId });
  res.status(200).json(cert);
});

module.exports = router;
