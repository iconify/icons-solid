import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.mt5ep3wyp {
  fill: currentColor;
  d: path("M17.9 11.95H6.1l.545-5.448A5 5 0 0 1 11.62 2h.76a5 5 0 0 1 4.975 4.502ZM19.829 14A3 3 0 0 1 18 17.829V21a1 1 0 0 1-2 0v-3H8v3a1 1 0 0 1-2 0v-3.171A3 3 0 0 1 4.171 14Z");
}
</style><path class="mt5ep3wyp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chair-fill-round"} {...others} />);
}

export default Component;
