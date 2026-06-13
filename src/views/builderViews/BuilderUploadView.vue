<script setup>
import { useRoute } from 'vue-router';
import UploadCard from '@/components/cards/UploadCard.vue';
import Feedback from '@/components/Feedback.vue';
import { Check, X } from '@lucide/vue';
const route = useRoute();
</script>
<template>
	<UploadCard class="upload-card" :projectId="route.params.id" />
	<Feedback>

		<template #default="{ feedback }">
			<component :is="feedback.type === 'success' ? Check : X" />
			<p>{{ feedback.message }}</p>
		</template>
	</Feedback>

</template>
<style scoped lang="scss">
.upload-card {
	margin-top: 50px;
}
</style>
