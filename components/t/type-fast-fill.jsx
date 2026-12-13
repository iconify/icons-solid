import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.t5enkabtu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 6L9 5C9 3.8954 9.8954 3 11 3L19 3C20.1046 3 21 3.8954 21 5L21 6M15 3L15 21M12 21L18 21M3 11L11 11M6 16L11 16");
}
</style><path class="t5enkabtu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:type-fast-fill"} {...others} />);
}

export default Component;
