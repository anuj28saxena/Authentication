
export function generateOtp() {
     return Math.floor(100000 + Math.random() * 900000).toString();
}

export function getOtpHtml(otp) {
     return `
          <!DOCTYPE html>
          <html lang="en">
          <head>
               <meta charset="UTF-8">
               <meta name="viewport" content="width=device-width, initial-scale=1.0">
               <title>OTP Verification</title>
               <style>
                    body {
                         font-family: Arial, sans-serif;
                         background-color: #f4f4f4;
                         display: flex;
                         justify-content: center;
                         align-items: center;
                         height: 100vh;
                    }
                    .container {
                         background-color: #fff;
                         padding: 20px;
                         border-radius: 5px;
                    }
                    .otp{
                         font-size: 24px;
                         font-weight: bold;
                         color: #333;
                    }
                    </style>
               </head>
               <body>
                    <div class="container">
                         <p>Your OTP for email verification is:</p>
                         <p class="otp">${otp}</p>
                         <p>This OTP is valid for 10 minutes. Please do not share it with anyone.</p>
                    </div>
               </body>
          </html>
     `;
}
