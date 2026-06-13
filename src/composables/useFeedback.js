import { ref } from 'vue';

const feedbacks = ref([]);

export const useFeedback = () => {
	const show = (message, type = 'success') => {
		const id = Date.now();
		feedbacks.value.push({ id, message, type });
		setTimeout(() => {
			feedbacks.value = feedbacks.value.filter(feedback => feedback.id !== id);
		}, 5000);
	};
	return { show, feedbacks };
};
