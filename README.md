# 🍔 TastyBites - DevOps Project

A modern food ordering application deployed on **Kubernetes** with full monitoring using **Prometheus** and **Grafana**.

---

## 🏗️ Architecture

```
Internet
    │
    ▼
 Ingress (nginx)
    │
    ▼
TastyBites App (Pods in tastybites namespace)
    │
    ▼
Prometheus (scrapes metrics) ──► Alertmanager (sends alerts)
    │
    ▼
Grafana (visualizes dashboards)
```

---

## 🛠️ Tech Stack

| Layer | Tool |
|-------|------|
| Frontend | React + Vite + Tailwind CSS |
| Containerization | Docker |
| Orchestration | Kubernetes (Minikube / EKS) |
| Monitoring | Prometheus v2.47 |
| Visualization | Grafana v10.2 |
| Alerting | Alertmanager v0.26 |
| Scaling | HorizontalPodAutoscaler (HPA) |

---

## 📁 Project Structure

```
menu-snap-buy-main/
├── src/                    # React frontend source
├── Dockerfile              # Docker build file
├── nginx.conf              # Nginx config for static serving
├── k8s/                    # Kubernetes manifests (app)
│   ├── namespace.yaml      # tastybites namespace
│   ├── configmap.yaml      # App configuration
│   ├── secret.yaml         # Sensitive credentials
│   ├── deployment.yaml     # App deployment (2 replicas)
│   ├── service.yaml        # NodePort service
│   ├── ingress.yaml        # Ingress routing
│   └── hpa.yaml            # Horizontal Pod Autoscaler
└── monitoring/             # Monitoring stack
    ├── namespace.yaml      # monitoring namespace
    ├── prometheus/
    │   ├── configmap.yaml  # Scrape configs + Alert rules
    │   ├── deployment.yaml # Prometheus + RBAC
    │   └── service.yaml    # Exposed on :30090
    ├── grafana/
    │   ├── configmap.yaml  # Datasource + Dashboard
    │   ├── deployment.yaml # Grafana deployment
    │   └── service.yaml    # Exposed on :30030
    └── alertmanager/
        ├── configmap.yaml  # Alert routing rules
        └── deployment.yaml # Alertmanager + Service (:30093)
```

---

## 🚀 Quick Setup Guide

### Prerequisites
- Docker installed
- Minikube installed
- kubectl installed

---

### Step 1: Start Minikube

```bash
minikube start --driver=docker
minikube addons enable ingress
minikube addons enable metrics-server
```

### Step 2: Build Docker Image

```bash
docker build -t tastybites:latest .

# Load image into Minikube
minikube image load tastybites:latest
```

### Step 3: Deploy TastyBites App

```bash
# Create namespace first
kubectl apply -f k8s/namespace.yaml

# Deploy all app resources
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
kubectl apply -f k8s/hpa.yaml

# Verify
kubectl get all -n tastybites
```

### Step 4: Deploy Monitoring Stack

```bash
# Create monitoring namespace
kubectl apply -f monitoring/namespace.yaml

# Deploy Prometheus
kubectl apply -f monitoring/prometheus/configmap.yaml
kubectl apply -f monitoring/prometheus/deployment.yaml
kubectl apply -f monitoring/prometheus/service.yaml

# Deploy Alertmanager
kubectl apply -f monitoring/alertmanager/configmap.yaml
kubectl apply -f monitoring/alertmanager/deployment.yaml

# Deploy Grafana
kubectl apply -f monitoring/grafana/configmap.yaml
kubectl apply -f monitoring/grafana/deployment.yaml
kubectl apply -f monitoring/grafana/service.yaml

# Verify
kubectl get all -n monitoring
```

### Step 5: Access the Services

```bash
# Get Minikube IP
minikube ip

# Access URLs (replace <MINIKUBE-IP> with actual IP)
# TastyBites App  → http://<MINIKUBE-IP>:30080
# Prometheus      → http://<MINIKUBE-IP>:30090
# Grafana         → http://<MINIKUBE-IP>:30030  (admin / admin123)
# Alertmanager    → http://<MINIKUBE-IP>:30093
```

---

## 📊 Grafana Dashboard

1. Open Grafana: `http://<MINIKUBE-IP>:30030`
2. Login: **admin** / **admin123**
3. Go to **Dashboards → TastyBites**
4. View live metrics: Running Pods, CPU, Memory, Pod Restarts

---

## ⚡ Useful kubectl Commands

```bash
# Check pod status
kubectl get pods -n tastybites
kubectl get pods -n monitoring

# Watch HPA auto-scaling
kubectl get hpa -n tastybites -w

# View pod logs
kubectl logs -l app=tastybites -n tastybites

# Check Prometheus targets
# Open: http://<MINIKUBE-IP>:30090/targets

# Describe deployment
kubectl describe deployment tastybites-app -n tastybites

# Scale manually
kubectl scale deployment tastybites-app --replicas=4 -n tastybites
```

---

## 🧹 Cleanup

```bash
kubectl delete namespace tastybites
kubectl delete namespace monitoring
minikube stop
```

---

## 👨‍💻 Author

**Divye Sharma** | DevOps Project
