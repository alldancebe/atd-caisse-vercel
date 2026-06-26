export default (req, res) => {
  res.status(200).json({
    firebase: process.env.FIREBASE_PROJECT_ID ? '✅' : '❌',
    ecwid: process.env.ECWID_STORE_ID ? '✅' : '❌',
    sumup: process.env.SUMUP_MERCHANT_CODE ? '✅' : '❌'
  });
};