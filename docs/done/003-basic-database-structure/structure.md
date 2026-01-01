# Database Structure Proposal

## Collections

### 1. spaces

The central organization unit.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | auto | - | PocketBase auto-generated |
| name | text | yes | Space name |
| slug | text | yes | URL-friendly identifier (unique) |
| created | auto | - | PocketBase auto-generated |
| updated | auto | - | PocketBase auto-generated |

**Unique constraint:** slug

---

### 2. space_members

Join table for users and spaces with access levels.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | auto | - | PocketBase auto-generated |
| space | relation | yes | -> spaces (single) |
| user | relation | yes | -> users (single) |
| role | select | yes | Options: `manage`, `edit`, `view` |
| created | auto | - | PocketBase auto-generated |
| updated | auto | - | PocketBase auto-generated |

**Unique constraint:** space + user combination

**Role permissions:**
- `manage`: full access + add/remove users + change access levels
- `edit`: create/update/delete songs, recordings, comments
- `view`: read-only access

---

### 3. space_invitations

Pending invitations to join a space.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | auto | - | PocketBase auto-generated |
| space | relation | yes | -> spaces (single) |
| email | email | yes | Invited user's email |
| role | select | yes | Options: `manage`, `edit`, `view` |
| invited_by | relation | yes | -> users (single) |
| created | auto | - | PocketBase auto-generated |
| updated | auto | - | PocketBase auto-generated |

**Unique constraint:** space + email combination

**Flow:**
1. Manager creates invitation with email and role
2. User receives email with invitation link
3. User logs in (or registers) and accepts invitation
4. space_member is created with the specified role
5. Invitation is deleted

---

### 4. albums

Optional grouping for songs.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | auto | - | PocketBase auto-generated |
| space | relation | yes | -> spaces (single) |
| name | text | yes | Album name |
| description | text | no | Optional description |
| created | auto | - | PocketBase auto-generated |
| updated | auto | - | PocketBase auto-generated |

---

### 5. songs

Songs that can group multiple recordings.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | auto | - | PocketBase auto-generated |
| space | relation | yes | -> spaces (single) |
| album | relation | no | -> albums (single, optional) |
| name | text | yes | Song name |
| description | text | no | Optional description |
| created | auto | - | PocketBase auto-generated |
| updated | auto | - | PocketBase auto-generated |

---

### 6. recordings

Audio recordings. Most recordings have a single audio file (the mix). Multi-track recordings also have separate stems.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | auto | - | PocketBase auto-generated |
| space | relation | yes | -> spaces (single) |
| song | relation | no | -> songs (single, optional) |
| name | text | yes | Recording name/title |
| description | text | no | Optional description |
| audio_file | file | yes | The main audio file (mix) |
| peaks_data | json | no | Waveform peaks (30 points/sec) |
| duration | number | no | Duration in seconds |
| sample_rate | number | no | Sample rate in Hz (e.g., 44100, 48000) |
| bit_depth | number | no | Bit depth (e.g., 16, 24, 32) |
| channels | number | no | Number of channels (1=mono, 2=stereo) |
| format | text | no | File format (e.g., "wav", "mp3", "flac") |
| codec | text | no | Audio codec (e.g., "pcm", "mp3", "aac") |
| bitrate | number | no | Bitrate in kbps (for lossy formats) |
| created | auto | - | PocketBase auto-generated |
| updated | auto | - | PocketBase auto-generated |

**Note:** Recordings without a song will appear in an "Unsorted" section.
**Note:** Audio metadata fields are populated during upload processing.

---

### 7. stems

Separated audio files for multi-track recordings (optional).

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | auto | - | PocketBase auto-generated |
| recording | relation | yes | -> recordings (single) |
| name | text | yes | Stem name (e.g., "Vocals", "Drums", "Bass") |
| audio_file | file | yes | The audio file |
| peaks_data | json | no | Waveform peaks (30 points/sec) |
| position | number | no | Order/position in the stem list |
| duration | number | no | Duration in seconds |
| sample_rate | number | no | Sample rate in Hz (e.g., 44100, 48000) |
| bit_depth | number | no | Bit depth (e.g., 16, 24, 32) |
| channels | number | no | Number of channels (1=mono, 2=stereo) |
| format | text | no | File format (e.g., "wav", "mp3", "flac") |
| codec | text | no | Audio codec (e.g., "pcm", "mp3", "aac") |
| bitrate | number | no | Bitrate in kbps (for lossy formats) |
| created | auto | - | PocketBase auto-generated |
| updated | auto | - | PocketBase auto-generated |

**Usage:**
- Single-track recordings: no stems needed, just use recording.audio_file
- Multi-track recordings: recording.audio_file is the mix, stems contain separated parts

---

### 8. comments

Comments on recordings, stems, songs, or albums with optional time markers.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | auto | - | PocketBase auto-generated |
| space | relation | yes | -> spaces (single) |
| user | relation | yes | -> users (single) |
| recording | relation | no | -> recordings (single) |
| stem | relation | no | -> stems (single) |
| song | relation | no | -> songs (single) |
| album | relation | no | -> albums (single) |
| content | text | yes | Comment text |
| time_start | number | no | Start time in seconds (for recordings/stems) |
| time_end | number | no | End time in seconds (for regions) |
| created | auto | - | PocketBase auto-generated |
| updated | auto | - | PocketBase auto-generated |

**Validation:** Exactly one of recording/stem/song/album must be set.

**Time marker types:**
- No time: comment on entire recording
- time_start only: comment at a specific point
- time_start + time_end: comment on a time region

---

### 9. activities

Activity feed entries for tracking changes in a space.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | auto | - | PocketBase auto-generated |
| space | relation | yes | -> spaces (single) |
| user | relation | yes | -> users (who performed the action) |
| action | select | yes | Options: `created`, `updated`, `deleted`, `commented` |
| entity_type | select | yes | Options: `recording`, `stem`, `song`, `album`, `comment` |
| entity_id | text | yes | ID of the affected entity |
| entity_name | text | no | Name/title for display (denormalized) |
| metadata | json | no | Additional context (e.g., comment preview) |
| created | auto | - | PocketBase auto-generated |

**Usage:**
- Query by space to get space activity
- Query by user's spaces to get aggregated feed across all spaces
- entity_name is denormalized for display without extra lookups
- metadata can store preview text, old/new values, etc.

**Examples:**
- User uploaded "Rehearsal 2024-01-15" → action=created, entity_type=recording
- User commented on "Bridge section" → action=commented, entity_type=recording, metadata={preview: "I think..."}
- User updated song "Intro" → action=updated, entity_type=song

---

## Entity Relationships Diagram

```
users (built-in)
    │
    ├──< space_members >── spaces
    │                         │
    │                         ├──< space_invitations (pending)
    │                         │
    │                         ├──< albums
    │                         │      │
    │                         │      └──< songs
    │                         │            │
    │                         ├────────────┘ (songs can also be directly under space)
    │                         │
    │                         ├──< recordings (with audio_file) ──> songs (optional)
    │                         │      │
    │                         │      └──< stems (optional, for multi-track)
    │                         │
    │                         ├──< comments ──> recordings/stems/songs/albums
    │                         │
    │                         └──< activities (feed)
    │
    └──< space_invitations.invited_by
```

---

## Future Considerations (not implemented now)

### tags
For tagging recordings/songs.

| Field | Type |
|-------|------|
| space | relation |
| name | text |

### entity_tags (join table)
| Field | Type |
|-------|------|
| tag | relation |
| recording/song | relation |

### polls
For voting on recordings.

| Field | Type |
|-------|------|
| space | relation |
| name | text |
| recordings | relation (multiple) |

### poll_votes
| Field | Type |
|-------|------|
| poll | relation |
| user | relation |
| recording | relation |
