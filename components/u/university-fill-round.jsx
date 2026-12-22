import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.vp8j-db6u {
  fill: currentColor;
  d: path("M13.053 9.673a3 3 0 0 1-2.106 0L3.649 6.936a1 1 0 0 1 0-1.872l7.298-2.737a3 3 0 0 1 2.106 0l7.298 2.737A1 1 0 0 1 21 6v3a1 1 0 0 1-2 0V7.443ZM7 12v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m2 8a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}
</style><path class="vp8j-db6u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:university-fill-round"} {...others} />);
}

export default Component;
