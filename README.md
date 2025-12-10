# Smart Home Automation System

Purpose

This project is a runnable, educational Smart Home Automation application implemented with Spring Boot. Its main goal is to demonstrate essential software design patterns through working, realistic examples tied to a simple smart-home domain so you can both learn the patterns and run the system end-to-end.

Key goals
- Provide medium-complexity, fully runnable examples that illustrate the intent and structure of each pattern (not just tiny snippets).
- Keep implementations focused: one clear, full use-case per behavioral/creational pattern and concise but faithful structural pattern examples.
- Offer a REST API and persistence (PostgreSQL + Flyway) so examples can be exercised in an integrated environment.

What this repository contains
- Creational patterns: Factory Method, Abstract Factory, Builder — each implemented with a complete use-case for device creation and routine assembly.
- Structural patterns: Composite, Adapter, Decorator — each implemented to show the pattern's essential structure and usage with devices.
- Behavioral patterns: Observer, Command, State — one focused example each demonstrating notification, command encapsulation (with undo), and mode-based behavior.
- A small REST API for creating/managing devices and routines, plus sample Flyway migrations and sample data.

Intended audience
- Students and engineers learning design patterns and how to map them into a practical Spring Boot application.
- Developers who want runnable, extendable examples combining patterns with real framework concerns (REST, persistence, DI).

Quick run notes
- Java 17+, Maven are required.
- PostgreSQL database: create a database named `smarthome_db` and ensure credentials match `src/main/resources/application.properties` (default in this repo: user `postgres`, password `admin`).

Database example (psql)

CREATE DATABASE smarthome_db;

Default datasource (edit if needed):

spring.datasource.url=jdbc:postgresql://localhost:5432/smarthome_db
spring.datasource.username=postgres
spring.datasource.password=admin

Run the app:

# Using the Maven wrapper on Windows (cmd.exe)
./mvnw.cmd spring-boot:run

# Or build and run the JAR
./mvnw.cmd clean package
java -jar target/demo-0.0.1-SNAPSHOT.jar

A comprehensive Smart Home Automation System demonstrating three **Creational Design Patterns**:
1. **Factory Method Pattern**
2. **Abstract Factory Pattern**
3. **Builder Pattern**

## Architecture Overview

### Domain Models
- **SmartDevice** (abstract base class)
  - Light
  - Thermostat
  - SecurityCamera
  - SmartPlug
- **AutomationRoutine**
- **DeviceAction**

### Design Patterns Implementation

#### 1. Factory Method Pattern
Creates different types of smart devices with specific initialization logic.

**Classes:**
- `SmartDeviceFactory` (abstract creator)
- `LightFactory`, `ThermostatFactory`, `SecurityCameraFactory`, `SmartPlugFactory` (concrete creators)

**Benefits:**
- Each device type has its own factory with specific initialization
- New device types can be added without modifying existing code
- Encapsulates device creation logic

**Usage Example:**
```java
SmartDevice light = lightFactory.createAndInitialize("Living Room Light", DeviceBrand.GOOGLE_HOME, "Living Room");
```

#### 2. Abstract Factory Pattern
Creates families of compatible devices for different brand ecosystems.

**Classes:**
- `SmartHomeEcosystemFactory` (abstract factory interface)
- `GoogleHomeFactory`, `AmazonAlexaFactory`, `AppleHomeKitFactory` (concrete factories)

**Benefits:**
- Ensures device compatibility within the same ecosystem
- Different brands have different default configurations
- Easy to add new ecosystems

**Usage Example:**
```java
SmartHomeEcosystemFactory factory = new GoogleHomeFactory();
Light light = factory.createLight("Kitchen Light", "Kitchen");
Thermostat thermostat = factory.createThermostat("Main Thermostat", "Hallway");
```

#### 3. Builder Pattern
Constructs complex automation routines with validation.

**Classes:**
- `AutomationRoutineBuilder` (builder)
- `RoutineDirector` (director for common patterns)

**Benefits:**
- Step-by-step construction of complex routines
- Built-in validation logic
- Fluent interface for readable code
- Reusable director for common scenarios

**Usage Example:**
```java
AutomationRoutine routine = new AutomationRoutineBuilder()
    .setName("Good Morning")
    .setDescription("Wake up routine")
    .setBrightness(livingRoomLight, 30)
    .addDelay(5)
    .setBrightness(livingRoomLight, 100)
    .setTemperature(thermostat, 22.0)
    .turnOnDevice(coffeeMaker)
    .build();
```

## REST API Endpoints

### Device Management

#### Factory Method Pattern Endpoints
```http
POST /api/devices
Content-Type: application/json

{
  "deviceType": "LIGHT",
  "name": "Living Room Light",
  "brand": "GOOGLE_HOME",
  "location": "Living Room"
}
```

#### Abstract Factory Pattern Endpoints
```http
POST /api/devices/ecosystem
Content-Type: application/json

{
  "ecosystem": "GOOGLE_HOME",
  "deviceType": "LIGHT",
  "name": "Kitchen Light",
  "location": "Kitchen"
}
```

#### Other Device Endpoints
```http
GET    /api/devices                    # Get all devices
GET    /api/devices/{id}               # Get device by ID
GET    /api/devices/type/{deviceType}  # Get devices by type
GET    /api/devices/brand/{brand}      # Get devices by brand
GET    /api/devices/location/{location} # Get devices by location
POST   /api/devices/{id}/toggle        # Toggle device on/off
GET    /api/devices/{id}/status        # Get device status
DELETE /api/devices/{id}               # Delete device
```

### Automation Routine Management

#### Builder Pattern Endpoints
```http
POST /api/routines
Content-Type: application/json

{
  "routineType": "GOOD_MORNING",
  "deviceIds": [1, 2, 3]
}
```

```http
POST /api/routines
Content-Type: application/json

{
  "routineType": "GOOD_NIGHT",
  "deviceIds": [1, 2, 4, 5]
}
```

#### Other Routine Endpoints
```http
GET    /api/routines              # Get all routines
GET    /api/routines/{id}         # Get routine by ID
GET    /api/routines/enabled      # Get enabled routines
POST   /api/routines/{id}/execute # Execute routine
DELETE /api/routines/{id}         # Delete routine
```

## Database Schema

The system uses PostgreSQL with Flyway migrations:

### Tables
- `smart_devices` - Base table for all devices
- `lights` - Light-specific attributes
- `thermostats` - Thermostat-specific attributes
- `security_cameras` - Camera-specific attributes
- `smart_plugs` - Smart plug-specific attributes
- `automation_routines` - Automation routines
- `device_actions` - Actions within routines

## Setup Instructions

### Prerequisites
- Java 17+
- PostgreSQL database
- Maven

### Database Setup
1. Create PostgreSQL database:
```sql
CREATE DATABASE smarthouse_db;
```

2. Update `application.properties` with your database credentials (already configured):
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/smarthouse_db
spring.datasource.username=postgres
spring.datasource.password=admin
```

### Run the Application
```bash
# Using Maven wrapper
./mvnw.cmd spring-boot:run

# Or build and run
./mvnw.cmd clean package
java -jar target/demo-0.0.1-SNAPSHOT.jar
```

The application will:
1. Create database tables via Flyway migrations
2. Insert sample data
3. Start on http://localhost:8080

## Pattern Demonstration Examples

### Example 1: Factory Method Pattern
Create devices using specific factories:
```bash
curl -X POST http://localhost:8080/api/devices \
  -H "Content-Type: application/json" \
  -d '{
    "deviceType": "LIGHT",
    "name": "Bedroom Light",
    "brand": "GOOGLE_HOME",
    "location": "Bedroom"
  }'
```

### Example 2: Abstract Factory Pattern
Create a complete Google Home ecosystem:
```bash
# Create Google Home light
curl -X POST http://localhost:8080/api/devices/ecosystem \
  -H "Content-Type: application/json" \
  -d '{
    "ecosystem": "GOOGLE_HOME",
    "deviceType": "LIGHT",
    "name": "Office Light",
    "location": "Office"
  }'

# Create Google Home thermostat
curl -X POST http://localhost:8080/api/devices/ecosystem \
  -H "Content-Type: application/json" \
  -d '{
    "ecosystem": "GOOGLE_HOME",
    "deviceType": "THERMOSTAT",
    "name": "Office Thermostat",
    "location": "Office"
  }'
```

### Example 3: Builder Pattern
Create a "Good Morning" routine:
```bash
curl -X POST http://localhost:8080/api/routines \
  -H "Content-Type: application/json" \
  -d '{
    "routineType": "GOOD_MORNING",
    "deviceIds": [1, 4, 6]
  }'
```

Execute the routine:
```bash
curl -X POST http://localhost:8080/api/routines/1/execute
```

## Key Features

✅ **Factory Method Pattern**: Extensible device creation with specific initialization logic  
✅ **Abstract Factory Pattern**: Brand-specific device ecosystems (Google Home, Alexa, HomeKit)  
✅ **Builder Pattern**: Complex automation routines with validation  
✅ **JPA/Hibernate**: Object-relational mapping  
✅ **Flyway**: Database version control  
✅ **REST API**: Complete CRUD operations  
✅ **PostgreSQL**: Relational database storage  
✅ **Lombok**: Reduced boilerplate code  
✅ **Spring Boot**: Modern Java framework  

## Testing the Patterns

### Test Factory Method
1. Create different device types using their specific factories
2. Observe initialization logs showing device-specific setup
3. Verify each factory adds default values appropriate for that device type

### Test Abstract Factory
1. Create multiple devices from the same ecosystem
2. Verify they all have the same brand
3. Check that brand-specific defaults are applied (e.g., Alexa cameras default to 4K)

### Test Builder
1. Create a "Good Morning" routine
2. Execute the routine and observe the sequential actions
3. Create a "Good Night" routine with different devices
4. Verify delays between actions work correctly

## Project Structure
```
src/main/java/com/example/demo/
├── model/                    # Domain entities
│   ├── SmartDevice.java
│   ├── Light.java
│   ├── Thermostat.java
│   ├── SecurityCamera.java
│   ├── SmartPlug.java
│   ├── AutomationRoutine.java
│   └── DeviceAction.java
├── factory/                  # Factory Method Pattern
│   ├── SmartDeviceFactory.java
│   ├── LightFactory.java
│   ├── ThermostatFactory.java
│   ├── SecurityCameraFactory.java
│   └── SmartPlugFactory.java
├── abstractfactory/          # Abstract Factory Pattern
│   ├── SmartHomeEcosystemFactory.java
│   ├── GoogleHomeFactory.java
│   ├── AmazonAlexaFactory.java
│   └── AppleHomeKitFactory.java
├── builder/                  # Builder Pattern
│   ├── AutomationRoutineBuilder.java
│   └── RoutineDirector.java
├── repository/               # Data access layer
│   ├── SmartDeviceRepository.java
│   └── AutomationRoutineRepository.java
├── service/                  # Business logic
│   ├── SmartDeviceService.java
│   └── AutomationRoutineService.java
├── controller/               # REST controllers
│   ├── SmartDeviceController.java
│   └── AutomationRoutineController.java
└── dto/                      # Data transfer objects
    ├── CreateDeviceRequest.java
    ├── CreateEcosystemDeviceRequest.java
    └── CreateRoutineRequest.java
```

## Author
PSS Master's Project - Design Patterns Implementation
