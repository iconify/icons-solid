import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.c-qqf032s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3v18M7 9V4l5 5l5-5v5M7 21v-7l5-5l5 5v7M7 21l5-5l5 5M7 15H3V9h18v6h-4");
}
</style><path class="c-qqf032s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:perplexity-duotone-sharp"} {...others} />);
}

export default Component;
