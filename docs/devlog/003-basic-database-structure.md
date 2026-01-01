# Devlog: Basic Database Structure

## Summary

Implemented the core database schema for sonda.space using PocketBase migrations. Created 6 collections: spaces, space_members, albums, songs, recordings, and activities.

## Collections

### spaces
Central organizational unit with `name` and `slug` fields.

### space_members
Links users to spaces with role-based access (manage/edit/view). Indexed on space and user.

### albums
Optional song grouping with `name`, `description`, and space relation.

### songs
Musical pieces with `name`, `description`, space relation, and optional album relation.

### recordings
Audio files with comprehensive metadata:
- Relations: space (required), song (optional)
- Audio: audio_file, peaks_data (for waveforms), duration
- Metadata: sample_rate, bit_depth, channels, format, codec, bitrate, size_bytes

Indexed on space and song.

### activities
Activity feed tracking changes: space, user, action (created/updated/deleted/commented), entity_id, entity_name (Album/Song/Invitation/Recording/Space). Indexed on space, user, and entity.

## Design Decisions

1. **Recordings without songs** - Supports uploading before organizing
2. **Rich audio metadata** - Enables future format conversion and quality analysis
3. **Peaks data as JSON** - Quick access for waveform rendering
4. **Generic entity references** - entity_id + entity_name for activity flexibility
5. **Three-tier access** - manage/edit/view roles as specified

## Notes

- API rules are `null` (need configuration)
- Albums has a `field` relation that should be renamed to `space`
