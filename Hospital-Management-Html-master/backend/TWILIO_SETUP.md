# Fast2SMS Setup (FREE - India)

## Fast2SMS FREE Setup (100 SMS/day - India)

1. [fast2sms.com](https://www.fast2sms.com) → Signup (email)
2. Dashboard → **API Key** copy (30 chars)
3. `backend/.env`:
   ```
   FAST2SMS_API_KEY=AbCdEf1234567890AbCdEf1234567890XyZa
   ```
4. Restart `.\run_full_system.bat`
5. Register phone → Book → **SMS FREE!** (no number limits)

**Works:** All India numbers, Unicode (emojis), no Twilio!

**Test:** Backend logs `✅ SMS sent: {return:true}`

