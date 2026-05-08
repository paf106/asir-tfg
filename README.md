# ASIR TFG - Autoescalado con k3s en VPS

Proyecto base para desplegar una plataforma Kubernetes ligera sobre un unico VPS Ubuntu 24.04. K3s se instala directamente en el VPS en modo single-node 

## Componentes

- K3s single-node instalado con Ansible.
- Runtime de contenedores: `containerd`.
- Traefik instalado manualmente con Helm.
- HTTPS con Let's Encrypt.
- API REST: `pablosla/api-test:v1.1.0`.
- Web React: `pablosla/web-test:v1.0.1`.
- PostgreSQL `18.3` dentro del cluster.
- Prometheus y Grafana con `kube-prometheus-stack`.
- Autoescalado horizontal de pods con HPA para la API.
- Pruebas de carga con k6.

## Dominios

- `pabloavila.dev`: web React.
- `api.pabloavila.dev`: API REST.
- `grafana.pabloavila.dev`: Grafana.
- `prometheus.pabloavila.dev`: Prometheus.

## Configuracion Previa

Edita estos valores antes del despliegue:

- `ansible/inventory.ini`: cambia `CHANGE_ME_VPS_IP` por la IP publica del VPS.
- `ansible/group_vars/all.yml`: cambia `CHANGE_ME_EMAIL` por tu email real.
- `kubernetes/traefik/values.yaml`: no hace falta editarlo si usas Ansible; el playbook sustituye el email usando `ansible/group_vars/all.yml`.

En Cloudflare crea registros `A` para `pabloavila.dev`, `api`, `grafana` y `prometheus` apuntando a la IP publica del VPS. Para emitir certificados con HTTP-01, empieza con los registros en modo `DNS only` hasta que Let's Encrypt emita correctamente.

## Despliegue

Instala dependencias de Ansible en tu maquina de control. El despliegue se lanza por SSH contra el VPS, instala K3s y aplica la plataforma Kubernetes.

```bash
ansible-galaxy collection install -r ansible/requirements.yml
```

Ejecuta todo el despliegue:

```bash
ansible-playbook -i ansible/inventory.ini ansible/playbooks/site.yml
```

Tambien puedes ejecutar por fases:

```bash
ansible-playbook -i ansible/inventory.ini ansible/playbooks/01-prepare-vps.yml
ansible-playbook -i ansible/inventory.ini ansible/playbooks/02-install-k3s.yml
ansible-playbook -i ansible/inventory.ini ansible/playbooks/03-install-helm.yml
ansible-playbook -i ansible/inventory.ini ansible/playbooks/04-deploy-platform.yml
```

## Verificacion

Estos comandos se ejecutan en el VPS, donde `ansible/playbooks/02-install-k3s.yml` deja el kubeconfig en `/tmp/asir-tfg-kubeconfig.yaml`.

```bash
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get nodes
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get pods -A
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get ingress -A
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get hpa -n app
```

El cluster es single-node. El escalado planteado en el proyecto es horizontal a nivel de pods mediante HPA, no escalado de nodos.

## Prueba De Carga

```bash
k6 run tests/k6/api-load-test.js
```

Durante la prueba observa el HPA:

```bash
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get hpa -n app -w
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get pods -n app -w
```
