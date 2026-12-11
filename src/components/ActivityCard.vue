<script setup>
import {
  Terminal,
  ScanFace,
  Gamepad2,
  Palette,
  Microscope,
  ArrowUpRight,
  MapPin
} from 'lucide-vue-next'

defineProps({
  activity: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    default: 0
  }
})

const icons = [
  Terminal,
  ScanFace,
  Gamepad2,
  Palette,
  Microscope
]

const colors = [
  'escape',
  'ar',
  'motion',
  'wall',
  'micro'
]
</script>

<template>
  <RouterLink
    :to="activity.route"
    class="activity-card"
    :class="colors[index]"
  >
    <div class="card-header">
      <span class="mission-label">
        MISSION_{{ String(index + 1).padStart(2, '0') }}
      </span>

      <ArrowUpRight :size="20" class="card-arrow" />
    </div>

    <div class="card-icon">
      <component :is="icons[index] || Terminal" />
    </div>

    <h3 class="card-title">
      {{ activity.title }}
    </h3>

    <p class="card-description">
      {{ activity.description }}
    </p>

    <div v-if="activity.location" class="card-location">
      <MapPin :size="16" />
      <span>{{ activity.location }}</span>
    </div>

    <div class="card-footer">
      <span>+{{ activity.points }} XP</span>
      <ArrowUpRight :size="18" />
    </div>
  </RouterLink>
</template>

<style scoped>
.activity-card {
  --card-color: #f4ed32;
  --card-text: var(--primary-dark);

  position: relative;
  display: flex;
  flex-direction: column;

  width: 100%;
  min-width: 0;
  min-height: 290px;

  padding: 22px;

  background: var(--card-color);
  color: var(--card-text);

  border: 2px solid var(--primary-dark);
  box-shadow: 4px 4px 0 var(--primary-dark);

  text-decoration: none;

  transition:
    transform .2s ease,
    box-shadow .2s ease;
}

/* CORES */

.activity-card.escape {
  --card-color: #f4ed32;
}

.activity-card.ar {
  --card-color: #43d46b;
}

.activity-card.motion {
  --card-color: #f39222;
}

.activity-card.wall {
  --card-color: #1e4b82;
  --card-text: #ffffff;
}

.activity-card.micro {
  --card-color: #a78bfa;
  --card-text: var(--primary-dark);
}

.activity-card:hover {
  transform: translate(-3px, -3px);
  box-shadow: 7px 7px 0 var(--primary-dark);
}

/* HEADER */

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 24px;
}

.mission-label {
  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;
}

.card-arrow {
  flex-shrink: 0;
}

/* ICON */

.card-icon {
  margin-bottom: 20px;
}

.card-icon svg {
  width: 48px;
  height: 48px;
  stroke-width: 1.6;
}

/* TITLE */

.card-title {
  margin-bottom: 12px;

  font-family: var(--font-gaming);
  font-size: clamp(24px, 2.3vw, 34px);
  font-weight: 700;

  line-height: 1;
  letter-spacing: -1px;
  text-transform: uppercase;
  overflow-wrap: break-word;
}

/* DESCRIPTION */

.card-description {
  flex: 1;
  margin-bottom: 20px;
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: break-word;
}

/* LOCATION */

.card-location {
  display: flex;
  align-items: center;
  gap: 8px;

  margin-bottom: 18px;

  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;
  line-height: 1.5;
  text-transform: uppercase;
}

.card-location svg {
  flex-shrink: 0;
}

/* FOOTER */

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;

  margin-top: auto;
  padding-top: 14px;

  border-top: 1px solid currentColor;

  font-family: var(--font-code);
  font-size: 12px;
  font-weight: 700;
}

/* MOBILE */

@media (max-width: 600px) {
  .activity-card {
    padding: 24px;
    min-height: 260px;
  }

  .card-header {
    margin-bottom: 20px;
  }

  .mission-label {
    font-size: 12px;
  }

  .card-arrow {
    width: 22px;
    height: 22px;
  }

  .card-title {
    font-size: 34px;
  }

  .card-description {
    font-size: 15px;
  }

  .card-location {
    font-size: 12px;
  }

  .card-footer {
    font-size: 13px;
    padding-top: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .activity-card {
    transition: none;
  }

  .activity-card:hover {
    transform: none;
  }
}
</style>