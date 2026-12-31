import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.d051176ci {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.794 7.5v9L12 21l-7.794-4.5v-9L12 3Zm0 0H4.206L12 12v9Z");
}

.ft5dv1b6b {
  fill: none;
}

.vkjdobczx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 3l7.794 4.5v9L12 21l-7.794-4.5v-9ZM4.206 7.5h15.588L12 21m0 0v-9L4.206 7.5");
}
</style><g class="ft5dv1b6b"><path class="d051176ci"/><path class="vkjdobczx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cursor-logo-duotone-sharp"} {...others} />);
}

export default Component;
