import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.oanmluopt {
  fill: currentColor;
  d: path("M17.9 11.95H6.1l.725-7.249A3 3 0 0 1 9.81 2h4.38a3 3 0 0 1 2.985 2.701ZM19.829 14A3 3 0 0 1 18 17.829V21a1 1 0 0 1-2 0v-3H8v3a1 1 0 0 1-2 0v-3.171A3 3 0 0 1 4.171 14Z");
}
</style><path class="oanmluopt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chair-fill"} {...others} />);
}

export default Component;
