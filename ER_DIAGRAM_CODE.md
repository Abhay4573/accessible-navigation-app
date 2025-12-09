```mermaid
erDiagram
    USER ||--o{ ROUTE : searches
    USER ||--o{ ACCESSIBILITY_REPORT : submits
    USER ||--o{ SAVED_LOCATION : saves
    USER ||--o{ EMERGENCY_CONTACT : has
    USER ||--o{ NAVIGATION_HISTORY : creates
    USER ||--o{ SOS_ALERT : triggers
    
    LOCATION ||--o{ ROUTE : "start/end"
    LOCATION ||--o{ ACCESSIBILITY_SCORE : has
    LOCATION ||--o{ ACCESSIBILITY_REPORT : "reported_at"
    LOCATION ||--o{ CROWD_DENSITY : monitors
    LOCATION ||--o{ SAVED_LOCATION : references
    
    ROUTE ||--o{ ROUTE_STEP : contains
    ROUTE ||--o{ ROUTE_ALERT : has
    ROUTE ||--o{ NAVIGATION_HISTORY : records
    
    ACCESSIBILITY_REPORT ||--o{ REPORT_UPVOTE : receives
    
    USER {
        int user_id PK
        string name
        string email
        string phone
        string password_hash
        enum user_type "standard, premium, admin"
        enum mobility_profile "walking, wheelchair, visually_impaired, deaf_blind"
        boolean voice_navigation
        boolean high_contrast
        boolean large_text
        timestamp created_at
        timestamp last_login
    }
    
    LOCATION {
        int location_id PK
        string name
        string address
        float latitude
        float longitude
        string city
        string state
        string country
        string postal_code
        enum location_type "building, landmark, transport, parking"
        json amenities
        timestamp created_at
    }
    
    ACCESSIBILITY_SCORE {
        int score_id PK
        int location_id FK
        int overall_score "0-100"
        int ramp_availability "0-30"
        int elevator_access "0-25"
        int path_width "0-15"
        int surface_quality "0-15"
        int lighting "0-10"
        int signage "0-5"
        enum rating "excellent, good, fair, poor"
        json recommendations
        int total_reports
        timestamp last_updated
    }
    
    ROUTE {
        int route_id PK
        int user_id FK
        int start_location_id FK
        int end_location_id FK
        float distance_km
        int duration_minutes
        enum navigation_mode "walking, driving, wheelchair"
        json path_coordinates
        json steps
        enum difficulty_level "easy, moderate, challenging, difficult"
        float slope_max
        string terrain_type
        boolean is_accessible
        timestamp created_at
    }
    
    ROUTE_STEP {
        int step_id PK
        int route_id FK
        int step_number
        string instruction
        float distance_meters
        int duration_seconds
        float latitude
        float longitude
        enum turn_type "straight, left, right, sharp_left, sharp_right, uturn"
        string landmark
        boolean has_ramp
        boolean has_elevator
    }
    
    ROUTE_ALERT {
        int alert_id PK
        int route_id FK
        enum alert_type "hazard, construction, crowded, weather, safety"
        string message
        float latitude
        float longitude
        enum severity "low, medium, high, critical"
        boolean is_active
        timestamp created_at
        timestamp expires_at
    }
    
    ACCESSIBILITY_REPORT {
        int report_id PK
        int user_id FK
        int location_id FK
        enum issue_type "broken_elevator, blocked_ramp, wet_floor, crowded, construction, poor_lighting, other"
        string description
        enum severity "low, medium, high, critical"
        float latitude
        float longitude
        int upvotes
        boolean verified
        enum status "active, resolved, expired"
        timestamp created_at
        timestamp resolved_at
    }
    
    REPORT_UPVOTE {
        int upvote_id PK
        int report_id FK
        int user_id FK
        timestamp created_at
    }
    
    CROWD_DENSITY {
        int density_id PK
        int location_id FK
        int percentage "0-100"
        enum level "low, moderate, high, very_high"
        int wait_time_minutes
        int people_count
        timestamp recorded_at
    }
    
    SAVED_LOCATION {
        int saved_id PK
        int user_id FK
        int location_id FK
        string nickname
        string notes
        boolean is_favorite
        timestamp created_at
    }
    
    NAVIGATION_HISTORY {
        int history_id PK
        int user_id FK
        int route_id FK
        timestamp started_at
        timestamp completed_at
        int actual_duration_minutes
        boolean completed
        json feedback
    }
    
    EMERGENCY_CONTACT {
        int contact_id PK
        int user_id FK
        string name
        string phone
        string email
        string relationship
        boolean is_primary
        timestamp created_at
    }
    
    SOS_ALERT {
        int sos_id PK
        int user_id FK
        float latitude
        float longitude
        string location_description
        string indoor_floor
        string indoor_zone
        string nearest_landmark
        enum status "active, cancelled, resolved"
        json contacts_notified
        timestamp activated_at
        timestamp resolved_at
    }
```

---

## ENTITY-RELATIONSHIP DIAGRAM
## Accessible Navigator System

### Key Entities: 11
- USER
- LOCATION
- ACCESSIBILITY_SCORE
- ROUTE
- ROUTE_STEP
- ROUTE_ALERT
- ACCESSIBILITY_REPORT
- REPORT_UPVOTE
- CROWD_DENSITY
- SAVED_LOCATION
- NAVIGATION_HISTORY
- EMERGENCY_CONTACT
- SOS_ALERT

### Total Relationships: 16

### Cardinality:
- One-to-Many (||--o{): 16 relationships
- Each user can have multiple routes, reports, contacts, etc.
- Each location can have multiple scores, reports, crowd data
- Each route contains multiple steps and alerts

---

## HOW TO VISUALIZE THIS DIAGRAM:

### Method 1: Mermaid Live Editor (Recommended)
1. Go to: https://mermaid.live/
2. Copy the code between ```mermaid and ```
3. Paste into the editor
4. Diagram will render automatically
5. Click "Actions" → "Download PNG" or "Download SVG"
6. Use in your presentation

### Method 2: VS Code
1. Install "Markdown Preview Mermaid Support" extension
2. Open this file in VS Code
3. Press Ctrl+Shift+V (preview)
4. Right-click → Copy Image
5. Paste into PowerPoint

### Method 3: Online Tools
- diagrams.net (draw.io)
- dbdiagram.io
- creately.com
- lucidchart.com

---

## Color Coding Suggestion for Presentation:

**Core Entities:** Blue (#00d4ff)
- USER
- LOCATION
- ROUTE

**Scoring/Analytics:** Purple (#a855f7)
- ACCESSIBILITY_SCORE
- CROWD_DENSITY

**Social/Community:** Green (#00ff88)
- ACCESSIBILITY_REPORT
- REPORT_UPVOTE

**Navigation:** Cyan (#00d4ff)
- ROUTE_STEP
- ROUTE_ALERT
- NAVIGATION_HISTORY

**Safety/Emergency:** Red (#ff4444)
- SOS_ALERT
- EMERGENCY_CONTACT

**User Preferences:** Yellow (#ffc107)
- SAVED_LOCATION

---

## Database Statistics:

**Total Tables:** 13
**Total Attributes:** 150+
**Primary Keys:** 13
**Foreign Keys:** 16+
**Indexes Required:** 25+
**Estimated Storage:** 50GB+ for 1 million users
