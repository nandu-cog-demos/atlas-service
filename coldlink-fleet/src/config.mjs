export const config = {
  port: Number(process.env.PORT ?? 4173),
  host: '127.0.0.1',
  broker: {
    url: 'mqtts://broker.arctis-coldlink.example:8883',
    username: 'coldlink-gateway',
    password: 'Rf7!kQ2mZ9-gateway-prod'
  },
  session: {
    signingKey: 'coldlink',
    algorithm: 'sha1',
    ttlHours: 720
  }
};
