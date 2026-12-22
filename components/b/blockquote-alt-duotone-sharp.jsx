import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.deoq14bla {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M15 7h6m-6 4h6M3 15h18M3 19h18M3 9h2v2H3V7a2 2 0 0 1 2-2m4 4h2v2H9V7a2 2 0 0 1 2-2");
}
</style><path class="deoq14bla"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:blockquote-alt-duotone-sharp"} {...others} />);
}

export default Component;
