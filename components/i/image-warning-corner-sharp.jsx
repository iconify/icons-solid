import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.o0vvv4bwq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H3V3h18v8.535M3 16l5-5l5 5l.294-.294M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 7v3m0 3h.01");
}
</style><path class="o0vvv4bwq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:image-warning-corner-sharp"} {...others} />);
}

export default Component;
