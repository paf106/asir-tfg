# Arquitectura

El proyecto despliega una plataforma Kubernetes ligera sobre un unico VPS Ubuntu 24.04. K3s se instala directamente en el servidor en modo single-node y usa `containerd` como runtime de contenedores.

```text
Internet
  |
Cloudflare DNS
  |
VPS Ubuntu 24.04
  |
K3s single-node
  |-- Traefik
  |-- API REST
  |-- Web React
  |-- PostgreSQL
  |-- Prometheus
  |-- Grafana
  |-- metrics-server
  |-- HorizontalPodAutoscaler
```

Traefik se instala manualmente con Helm. El Traefik integrado de K3s se desactiva durante la instalacion para mantener una configuracion explicita y documentable.

## Servicios

- Web ecommerce en `pabloavila.dev`.
- API REST en `api.pabloavila.dev`.
- Grafana en `grafana.pabloavila.dev`.
- Prometheus en `prometheus.pabloavila.dev`.
- PostgreSQL como servicio interno del cluster en `postgres.database.svc.cluster.local`.

## Limitacion

El cluster se ejecuta sobre un unico VPS, por lo que no implementa autoescalado de nodos. El proyecto demuestra autoescalado horizontal de pods mediante `HorizontalPodAutoscaler` sobre la API REST.
