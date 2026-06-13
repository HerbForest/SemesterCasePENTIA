<script setup>
import { useFeedback } from '@/composables/useFeedback';

const { feedbacks } = useFeedback();
</script>

<template>
	<div class="feedback-container">
		<div v-for="feedback in feedbacks" :key="feedback.id" :class="['feedback', `feedback--${feedback.type}`]">
			<slot :feedback="feedback">
				<p class="feedback__message">{{ feedback.message }}</p>
			</slot>
		</div>
	</div>
</template>
<style lang="scss">
.feedback-container {
	position: fixed;
	bottom: 100px;
	left: 50%;
	transform: translateX(-50%);
	display: flex;
	flex-direction: column;
	gap: 8px;
	z-index: 999;
	width: 90%;
	max-width: 400px;
}

.feedback {
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 16px;
	border-radius: 16px;
	border: 1px solid $border-color;
	background: $card-color;
	box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
	animation: slide-up 0.3s ease;

	&--success {
		border-left: 4px solid $primary-color;
		background: $primary-color;
		color: white;
		border: none;

		.feedback__icon {
			color: $primary-color;
		}
	}

	&--error {
		border-left: 4px solid $destructive-color;
		background: $destructive-color;
		color: white;
		border: none;

		.feedback__icon {
			color: $destructive-color;
		}
	}

	&__icon {
		font-size: $font-size-lg;
		font-weight: $font-weight-bold;
		flex-shrink: 0;
	}

	&__message {
		color: $foreground-color;
		font-size: $font-size-sm;
		margin: 0;
	}
}

@keyframes slide-up {
	from {
		opacity: 0;
		transform: translateY(16px);
	}

	to {
		opacity: 1;
		transform: translateY(0);
	}
}
</style>
