import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.mdbpicbch {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L9 3L9 9L3 9L3 3ZM3 15L9 15L9 21L3 21L3 15ZM12 4L22 4M12 8L18 8M12 16L22 16M12 20L18 20");
}
</style><path class="mdbpicbch"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:layout-list-sharp"} {...others} />);
}

export default Component;
