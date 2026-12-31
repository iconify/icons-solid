import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sezqp7b3w {
  stroke-opacity: 0.4;
  d: path("m17.71 10.253l-6.223 6.222a3 3 0 1 1-4.242-4.242l6.222-6.223");
}

.zdribxb8a {
  d: path("m3.285 11.95l8.061-8.061a3 3 0 1 1 4.242 4.243l-6.222 6.222m6.222-6.222a3 3 0 1 1 4.243 4.242l-6.081 6.081a1 1 0 0 0 0 1.415l1.131 1.131");
}
</style><g class="nrj6p8qat"><path class="sezqp7b3w"/><path class="zdribxb8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:mcp-duocolor-round"} {...others} />);
}

export default Component;
