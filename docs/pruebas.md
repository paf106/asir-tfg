# Pruebas

Las pruebas de carga se realizan con k6 contra la API publica.

```bash
k6 run tests/k6/api-load-test.js
```

Tambien se puede cambiar el destino con una variable de entorno:

```bash
BASE_URL=https://api.pabloavila.dev k6 run tests/k6/api-load-test.js
```

Evidencias recomendadas para la memoria:

- Salida de `kubectl get hpa -n app -w`.
- Numero de pods antes, durante y despues de la prueba.
- Graficas de CPU y memoria en Grafana.
- Resultado final de k6.
- Capturas de Prometheus mostrando metricas del cluster.
