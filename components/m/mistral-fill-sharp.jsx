import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.pv_oakugp {
  fill: currentColor;
  d: path("M5.9 5h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m11.2 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2M5.9 8h3.8a1 1 0 0 1 0 2H5.9a1 1 0 0 1 0-2m8.4 0h3.8a1 1 0 0 1 0 2h-3.8a1 1 0 0 1 0-2m-8.4 3h12.2a1 1 0 0 1 0 2H5.9a1 1 0 0 1 0-2m0 3h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m5.6 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m5.6 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m-14 3h6.6a1 1 0 0 1 0 2H3.1a1 1 0 0 1 0-2m11.2 0h6.6a1 1 0 0 1 0 2h-6.6a1 1 0 0 1 0-2");
}
</style><path class="pv_oakugp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:mistral-fill-sharp"} {...others} />);
}

export default Component;
