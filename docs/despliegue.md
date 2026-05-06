# Despliegue

## Requisitos

- VPS con Ubuntu 24.04.
- Acceso SSH con usuario con privilegios `sudo`.
- Dominio `pabloavila.dev` gestionado en Cloudflare.
- Puertos 80 y 443 libres en el VPS.
- Ansible instalado en la maquina desde la que se ejecuta el despliegue.

## Pasos

1. Configurar DNS en Cloudflare.
2. Editar `ansible/inventory.ini` con la IP publica del VPS.
3. Editar el email de Let's Encrypt en `ansible/group_vars/all.yml`.
4. Instalar colecciones de Ansible con `ansible-galaxy collection install -r ansible/requirements.yml`.
5. Ejecutar `ansible-playbook -i ansible/inventory.ini ansible/playbooks/site.yml`.

K3s se instala directamente en el VPS con `containerd`. No se instala Docker porque Kubernetes puede ejecutar imagenes OCI/Docker directamente mediante `containerd`.

## Comprobaciones

```bash
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get nodes
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get pods -A
kubectl --kubeconfig /tmp/asir-tfg-kubeconfig.yaml get ingress -A
```
