plugins {
    alias(libs.plugins.android.application)
}

val releaseStoreFile = System.getenv("KORAI_ANDROID_KEYSTORE_FILE")
val releaseStorePassword = System.getenv("KORAI_ANDROID_KEYSTORE_PASSWORD")
val releaseKeyAlias = System.getenv("KORAI_ANDROID_KEY_ALIAS")
val releaseKeyPassword = System.getenv("KORAI_ANDROID_KEY_PASSWORD")
val releaseSigningConfigured = listOf(
    releaseStoreFile,
    releaseStorePassword,
    releaseKeyAlias,
    releaseKeyPassword
).all { !it.isNullOrBlank() }

android {
    namespace = "com.korai.player"
    compileSdk = 37
    buildToolsVersion = "36.0.0"

    defaultConfig {
        applicationId = "com.korai.player"
        minSdk = 26
        targetSdk = 37
        versionCode = 10800
        versionName = "1.8.0"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildFeatures {
        buildConfig = true
    }

    signingConfigs {
        create("release") {
            if (releaseSigningConfigured) {
                storeFile = file(requireNotNull(releaseStoreFile))
                storePassword = requireNotNull(releaseStorePassword)
                keyAlias = requireNotNull(releaseKeyAlias)
                keyPassword = requireNotNull(releaseKeyPassword)
            }
        }
    }

    buildTypes {
        getByName("release") {
            isMinifyEnabled = false
            if (releaseSigningConfigured) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    packaging {
        resources.excludes += setOf(
            "META-INF/DEPENDENCIES",
            "META-INF/LICENSE*",
            "META-INF/NOTICE*",
            "META-INF/AL2.0",
            "META-INF/LGPL2.1"
        )
    }
}

kotlin {
    compilerOptions {
        jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17)
    }
}

val repositoryRoot = rootProject.projectDir.parentFile
val webSource = repositoryRoot.resolve("src/frontend")
val webAssets = layout.projectDirectory.dir("src/main/assets/www")

val syncWebAssets by tasks.registering(Copy::class) {
    from(webSource) {
        exclude("**/*.test.js", "**/*.spec.js", "**/*.map")
    }
    into(webAssets)
    doFirst {
        val bundle = webSource.resolve("react-ui.bundle.js")
        if (!bundle.exists()) {
            throw GradleException(
                "React renderer bundle is missing. Run `npm ci` and `npm run build:renderer` in the repository root before building Android."
            )
        }
    }
}

tasks.named("preBuild").configure {
    dependsOn(syncWebAssets)
}

dependencies {
    implementation("androidx.activity:activity-ktx:1.13.1")
    implementation("androidx.core:core-ktx:1.19.1")
    implementation("androidx.webkit:webkit:1.18.0")
    implementation("androidx.documentfile:documentfile:1.1.0")
    implementation("androidx.media3:media3-exoplayer:1.11.1")
    implementation("androidx.media3:media3-session:1.11.1")
    implementation("org.nanohttpd:nanohttpd:2.3.1")
}
