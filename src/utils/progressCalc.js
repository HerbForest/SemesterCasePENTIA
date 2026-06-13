/**
 * Beregner datodrevet fremgang for en enkelt task i procent.
 * Returnerer 0 hvis i dag er før startdato, 100 hvis efter slutdato.
 * @param {Object} task - Task med startDate og endDate som datostrenge
 * @returns {number} Fremgang fra 0–100
 */
export const calcProgress = (task) => {
	const today = new Date();
	today.setHours(0, 0, 0, 0);

	const start = new Date(task.startDate);
	const end = new Date(task.endDate);

	if (today <= start) return 0;
	if (today >= end) return 100;

	return Math.round(((today - start) / (end - start)) * 100);
};
export const calcCompletionPercentage = (taskWithProgress) => {
	if (!taskWithProgress.length) return 0;
	const completed = taskWithProgress.filter((task) => task.progress === 100).length;
	return Math.round((completed / taskWithProgress.length) * 100);
};
