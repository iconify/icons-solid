import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.p_rzchbol {
  fill: currentColor;
  d: path("M11 8H3V6a3 3 0 0 1 3-3h5Zm10-2v8h-8V3h5a3 3 0 0 1 3 3m-10 4v11H6a3 3 0 0 1-3-3v-8Zm2 11v-5h8v2a3 3 0 0 1-3 3Z");
}
</style><path class="p_rzchbol"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:layout-board-fill"} {...others} />);
}

export default Component;
