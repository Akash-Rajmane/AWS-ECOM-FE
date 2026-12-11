const awsConfig = {
  Auth: {
    Cognito: {
      userPoolId: "ap-southeast-2_CFI6CZuVh", // e.g., ap-south-1_xxxxxxxxx
      userPoolClientId: "45h7s7pjjrkd3rklm210cns1jm", // e.g., 1a2b3c4d5e6f7g8h9i0j1k2l3m
      loginWith: {
        email: true,
      },
    },
  },
  API: {
    baseUrl: "https://4u16edmeac.execute-api.ap-southeast-2.amazonaws.com", //"YOUR_API_GATEWAY_URL", // e.g., https://xxxxxxxxxx.execute-api.ap-south-1.amazonaws.com
  },
};

export default awsConfig;
