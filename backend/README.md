# My Movie List 

## Installation

The project can be run using **Docker Compose**.

### 1. Start the application

Run the following command:

```
docker compose up --build
```

This will start:

* Django web server
* PostgreSQL database

---

### 2. Access the application

Open a browser and go to:

```
http://localhost:8000
```

---

## Test Accounts

The fixture includes the following test users:

- **admin** (superuser): username `admin`, password `admin123`
- **bob**: username `bob`, password `bob123`
- **alice**: username `alice`, password `alice123`

You can use these accounts to test the application.
