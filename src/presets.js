/**
 * INTERNAL: initialize presets.
 *
 * One "Channel Status" button per receiver channel, using the Channel Status Display feedback with the
 * same default labels and icons as the feedback itself. Companion 5 wires a preset's feedback into the
 * button's text and image layers automatically, so these buttons work without manual style overrides.
 *
 * @access protected
 * @since 2.4.0
 */
export function updatePresets() {
	const presets = {}
	const defaults = this.statusDisplayDefaults || {}

	for (let i = 1; i <= (this.model?.channels || 0); i++) {
		presets[`status_ch${i}`] = {
			type: 'button',
			category: 'Channel Status',
			name: `Channel ${i} status`,
			style: {
				text: '',
				size: '7',
				color: 0xffffff,
				bgcolor: 0x000000,
			},
			steps: [{ down: [], up: [] }],
			feedbacks: [
				{
					feedbackId: 'sample',
					options: {
						channel: i,
						labels: defaults.labels || ['name'],
						icons: defaults.icons || [],
						barlevel: 2,
					},
				},
			],
		}
	}

	this.setPresetDefinitions(presets)
}
