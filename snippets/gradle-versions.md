# Gradle Versions & Zero-Warning Policy

## Zero-Warning Build Policy

bradio.app maintains a 100% clean build across all surfaces. Warnings are not background noise - they are technical debt that must be resolved.

### Policy Rules
- **Zero warnings** in compilation, lint, and build configuration
- **No `@Suppress` annotations** except for documented exceptions
- **No deprecated API usage**
- **All lint issues** must be addressed or explicitly documented
- **Build warnings** block releases

### Documented Exceptions
Only AAOS `UnusedAttribute` warnings are allowed and must be documented in `app/aaos/docs/KNOWN_WARNINGS.md`.

## libs.versions.toml Example

```toml
[versions]
# Kotlin & Compose
kotlin = "2.0.21"
compose-multiplatform = "1.6.10"
compose-bom = "2024.10.01"

# Android
android-gradle-plugin = "8.7.2"
compile-sdk = "34"
min-sdk = "24"
target-sdk = "34"

# Dependencies
convex = "1.15.0"
kotlinx-coroutines = "1.8.1"
kotlinx-serialization = "1.7.3"
kotlinx-datetime = "0.6.1"

# Media
exoplayer = "1.4.1"
media3 = "1.4.1"

# Testing
junit = "4.13.2"
espresso-core = "3.6.1"
compose-ui-test = "1.7.4"

[libraries]
# Kotlin & Compose
kotlin-test = { module = "org.jetbrains.kotlin:kotlin-test", version.ref = "kotlin" }
kotlinx-coroutines-core = { module = "org.jetbrains.kotlinx:kotlinx-coroutines-core", version.ref = "kotlinx-coroutines" }
kotlinx-coroutines-android = { module = "org.jetbrains.kotlinx:kotlinx-coroutines-android", version.ref = "kotlinx-coroutines" }
kotlinx-serialization-json = { module = "org.jetbrains.kotlinx:kotlinx-serialization-json", version.ref = "kotlinx-serialization" }
kotlinx-datetime = { module = "org.jetbrains.kotlinx:kotlinx-datetime", version.ref = "kotlinx-datetime" }

# Compose BOM
compose-bom = { module = "androidx.compose:compose-bom", version.ref = "compose-bom" }
compose-ui = { module = "androidx.compose.ui:ui" }
compose-ui-tooling = { module = "androidx.compose.ui:ui-tooling" }
compose-ui-tooling-preview = { module = "androidx.compose.ui:ui-tooling-preview" }
compose-foundation = { module = "androidx.compose.foundation:foundation" }
compose-material3 = { module = "androidx.compose.material3:material3" }

# AndroidX
androidx-core-ktx = "androidx.core:core-ktx:1.13.1"
androidx-lifecycle-runtime-ktx = "androidx.lifecycle:lifecycle-runtime-ktx:2.8.6"
androidx-activity-compose = "androidx.activity:activity-compose:1.9.2"

# Media (ExoPlayer/Media3)
androidx-media3-exoplayer = { module = "androidx.media3:media3-exoplayer", version.ref = "media3" }
androidx-media3-ui = { module = "androidx.media3:media3-ui", version.ref = "media3" }
androidx-media3-session = { module = "androidx.media3:media3-session", version.ref = "media3" }

# Convex Backend
convex-kotlin = { module = "io.convex:convex-kotlin", version.ref = "convex" }

# Testing
junit = { module = "junit:junit", version.ref = "junit" }
androidx-espresso-core = { module = "androidx.test.espresso:espresso-core", version.ref = "espresso-core" }
compose-ui-test-junit4 = { module = "androidx.compose.ui:ui-test-junit4", version.ref = "compose-ui-test" }
compose-ui-test-manifest = { module = "androidx.compose.ui:ui-test-manifest", version.ref = "compose-ui-test" }

[plugins]
kotlin-multiplatform = { id = "org.jetbrains.kotlin.multiplatform", version.ref = "kotlin" }
kotlin-serialization = { id = "org.jetbrains.kotlin.plugin.serialization", version.ref = "kotlin" }
android-application = { id = "com.android.application", version.ref = "android-gradle-plugin" }
compose-multiplatform = { id = "org.jetbrains.compose", version.ref = "compose-multiplatform" }
convex = { id = "io.convex.convex-gradle", version.ref = "convex" }
```

## Build Validation

### Gradle Commands
```bash
# Full build with zero warnings
./gradlew build

# Lint check
./gradlew lint

# Test suite
./gradlew test

# Detekt (if configured)
./gradlew detekt
```

### CI/CD Integration
```yaml
# GitHub Actions example
- name: Build and Test
  run: |
    ./gradlew build
    ./gradlew lint
    ./gradlew test
```

## Version Update Strategy

### Monthly Review
- Check for new Kotlin/Compose releases
- Update dependency versions in batches
- Test thoroughly after updates
- Document any breaking changes

### Compatibility Testing
- Test on minimum SDK versions
- Verify AAOS compatibility
- Check Convex backend integration
- Run full test suite

## Dependency Management

### Allowed Dependencies
- Kotlin/Compose ecosystem
- AndroidX libraries
- Media3/ExoPlayer for audio
- Convex for backend
- Testing frameworks

### Prohibited Dependencies
- Analytics SDKs
- Advertising libraries
- Location services
- Social media integrations
- Third-party authentication

## Troubleshooting

### Common Warning Sources
- Deprecated API usage → Update to new APIs
- Unused imports → Remove or suppress if generated
- Resource conflicts → Resolve naming conflicts
- Version conflicts → Use dependency resolution

### Build Failures
- Check Android SDK installation
- Verify Gradle wrapper version
- Clear Gradle cache: `./gradlew clean`
- Update dependencies: `./gradlew build --refresh-dependencies`

Remember: A clean build is not optional - it's the standard.
