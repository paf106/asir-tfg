# Autoescalado

El autoescalado se implementa con `HorizontalPodAutoscaler` sobre el despliegue de la API REST.

El cluster es single-node porque se ejecuta en un unico VPS. Por este motivo, el autoescalado del proyecto se limita al aumento y reduccion de replicas de pods, no al escalado de nodos.

Configuracion principal:

- Minimo de replicas: 1.
- Maximo de replicas: 5.
- Metrica: CPU.
- Umbral: 60% de uso medio respecto al `requests.cpu`.

La API define recursos para que Kubernetes pueda calcular el porcentaje de uso:

```yaml
resources:
  requests:
    cpu: 100m
    memory: 128Mi
  limits:
    cpu: 500m
    memory: 512Mi
```

Durante una prueba de carga con k6, el consumo de CPU de la API aumenta y el HPA crea nuevas replicas hasta un maximo de cinco.

Comandos utiles:

```bash
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get hpa -n app -w
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get deployment api -n app
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get pods -n app -w
```
