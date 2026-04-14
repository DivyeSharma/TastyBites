# TastyBites — DevOps Guide

## 🚀 Running Locally

```bash
npm install
npm run dev
```

## 🐳 Docker

### Build & Run

```bash
docker build -t tastybites .
docker run -p 3000:80 tastybites
```

Visit `http://localhost:3000`

## ☸️ Kubernetes

### Deploy

```bash
# Build image (use your registry)
docker build -t your-registry/tastybites:latest .
docker push your-registry/tastybites:latest

# Update k8s/deployment.yaml image field, then:
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

# Check status
kubectl get pods
kubectl get svc tastybites-service
```

## 📊 Monitoring with Grafana

### Setup

1. Install Prometheus + Grafana via Helm:
   ```bash
   helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
   helm install prometheus prometheus-community/kube-prometheus-stack
   ```

2. Access Grafana (default admin/prom-operator):
   ```bash
   kubectl port-forward svc/prometheus-grafana 3001:80
   ```

### Metrics to Monitor

| Metric | Description |
|--------|-------------|
| CPU Usage | Container/pod CPU consumption |
| Memory Usage | RAM usage per pod |
| Network I/O | Ingress/egress traffic |
| HTTP Request Rate | Requests per second via nginx |
| Pod Restart Count | Stability indicator |
| Response Latency | p50/p95/p99 response times |

### Recommended Dashboards

- **Kubernetes Cluster Overview** (Dashboard ID: 6417)
- **NGINX Ingress** (Dashboard ID: 9614)
- **Node Exporter** (Dashboard ID: 1860)
