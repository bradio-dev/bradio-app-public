# Android Automotive OS - Touch Targets & Safety Patterns

## Touch Target Guidelines

### Minimum Sizes
- **Primary actions**: 76dp × 76dp minimum
- **Secondary actions**: 64dp × 64dp minimum
- **List items**: 76dp minimum height
- **Button touch areas**: 76dp × 76dp minimum

### Spacing
- **Between touch targets**: 8dp minimum
- **From screen edges**: 16dp minimum
- **From steering wheel area**: 24dp minimum

## Safety Patterns

### Parked-Only Features
Certain features must be disabled while driving:

```kotlin
// Example implementation
val isParked = parkingState.isParked

fun updateUIForDrivingState() {
    searchButton.isEnabled = isParked
    settingsButton.isEnabled = isParked
    countryTabs.interactionMode = if (isParked) {
        InteractionMode.Enabled
    } else {
        InteractionMode.Disabled
    }
}
```

### Features requiring parked state:
- Search functionality
- Settings/configuration
- Country tab management
- Station editing/favorites management

### Always available (driving-safe):
- Play/pause
- Volume control
- Station switching (from favorites/recent)
- Now Playing screen

## Visual Design

### High Contrast
- **Text**: Minimum 4.5:1 contrast ratio
- **Interactive elements**: Minimum 3:1 contrast ratio
- **Dark mode preferred** for reduced glare

### Typography
- **Primary text**: 16sp minimum
- **Secondary text**: 14sp minimum
- **Button labels**: 16sp minimum

### Iconography
- **Touch icons**: 24dp minimum size
- **Display icons**: 32dp minimum size
- **High contrast outlines** for better visibility

## Implementation Example

```kotlin
@Composable
fun AAOSScreen(
    isParked: Boolean,
    onStationSelect: (Station) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
    ) {
        // Always available controls
        PlaybackControls(
            modifier = Modifier.height(76.dp),
            isParked = isParked
        )
        
        // Parked-only search
        if (isParked) {
            SearchButton(
                modifier = Modifier
                    .size(76.dp)
                    .padding(8.dp),
                onClick = { /* Navigate to search */ }
            )
        }
        
        // Station list (always available)
        StationList(
            stations = stations,
            onStationSelect = onStationSelect,
            itemHeight = 76.dp
        )
    }
}
```

## Testing Checklist

- [ ] All touch targets meet minimum size requirements
- [ ] Parked-only features are properly disabled while driving
- [ ] High contrast mode works correctly
- [ ] Typography is readable at distance
- [ ] No gestures require fine motor control
- [ ] Voice control integration works where applicable

## References

- [Android Automotive OS Design Guidelines](https://developer.android.com/design/automotive)
- [Google Automotive Quality Guidelines](https://support.google.com/googleplay/answer/9859148)
