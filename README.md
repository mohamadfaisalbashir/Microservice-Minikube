# Major Assignment: Implementing Microservices with Minikube
**Course:** Cloud Computing
**Semester:** 4 (2025)

## 📖 Problem Background
This project was created to demonstrate the implementation of **Microservices** architecture using container orchestration (**Kubernetes**). Traditional systems (Monolith) have weaknesses in scalability and failure isolation. Therefore, this task breaks the application into three separate services that run on a local cluster (Minikube).

## 🎯 Learning Objectives
Through this project, we implement the following concepts:
1.  **Containerization:** Packaging Python and Node.js applications using Docker.
2.  **Orchestration:** Managing the container lifecycle using Kubernetes (K8s).
3.  **Service Discovery:** Inter-service communication using K8s Services (ClusterIP).
4.  **Configuration Management:** Managing environment variables using ConfigMap and Secrets.
5.  **Observability:** Monitoring system health using Prometheus and Grafana.

## 🏗️ System Architecture
The system consists of the following components:

1.  **Frontend (React):** User interface. Runs on Port `3000`.
2.  **Backend (Flask):** API Server that handles authentication logic (JWT). Runs on Port `5000`.
3.  **Database (PostgreSQL):** Persistent data storage. Runs on Port `5432`.
4.  **Monitoring Stack:** Prometheus for *scraping metrics* and Grafana for dashboard visualization.

## 🛠️ Technologies Used
| Component | Technology | Reason for Selection |
| :--- | :--- | :--- |
| **OS** | Linux (via WSL2/Ubuntu) | Native environment for Cloud Development. |
| **Cluster** | Minikube | A lightweight local Kubernetes solution for learning. |
| **Backend** | Python Flask | A lightweight, easy-to-learn framework for REST APIs. |
| **Frontend** | React.js | A popular component-based UI library. |
| **Database** | PostgreSQL | A reliable, *ACID compliant* open-source RDBMS. |

## 🚀 Installation & Testing Steps
Here are the steps to run this system in a local environment (Localhost):
### 1. Prerequisites
Ensure the following tools are installed:
* Docker Desktop / Docker Engine
* Minikube
* Kubectl

### 2. Setup Environment
For security reasons, sensitive files are not uploaded to the repository. Create a `.env` file in the root folder with the following configuration:
```bash
POSTGRES_USER=admin
POSTGRES_PASSWORD=admin
POSTGRES_DB=auth_db
JWT_SECRET_KEY=secret_key_for_task
```

### 3. Running with Kubernetes
Go to the project directory and run the command:
# 1. Apply Configuration
```bash
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/configmap.yaml
```

# 2. Deploy Database
```bash
kubectl apply -f k8s/database-deployment.yaml
kubectl apply -f k8s/database-service.yaml
```

# 3. Deploy Backend & Frontend
```bash
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml
```

### 4. Verification (Testing)
To ensure the system is running, check the status of Pods:
```bash
kubectl get pods
```
Make sure every status is running

### 5. Application Access
Use the minikube service to obtain the access URL:
```bash
minikube service auth-frontend --url
```
Open the URL in browser

📊 Testing Result
<img width="1854" height="807" alt="Screenshot 2026-01-18 180737" src="https://github.com/user-attachments/assets/83af2e88-91a0-4b0d-80ae-55e03e9e195c" />
<img width="1745" height="789" alt="Screenshot 2026-01-18 180915" src="https://github.com/user-attachments/assets/db9a25b8-e3da-44c6-80ae-5655d7a124ba" />

## 📝 Conclusion
The implementation of Kubernetes in this system successfully separates the workload between the frontend and backend. The use of ConfigMap facilitates configuration changes without having to rebuild the Docker image, which is a key principle in Cloud Native Development.
