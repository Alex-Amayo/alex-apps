---
topic: Reserving and refunding AI credits in a Cloudflare Worker
steps:
  - Worker verifies the account and reserves credits
  - AI Gateway sends the request to Gemini
branches:
  - Success | Save the music
  - Eligible failure | Return credits
---
Generating a bass line takes time. You can keep writing while you wait, so I needed the server to keep track of the request and the cost.

I reserve credits before calling the model. That keeps a second request from spending the same balance. The Worker saves the result to your history or returns the credits if the failure qualifies for a refund.
