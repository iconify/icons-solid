import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.lduqzhb7x {
  fill: currentColor;
  d: path("M15 2a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V4h-1v2h1a1 1 0 0 1 1 1v1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h2V7a1 1 0 0 1 1-1h1V4H9a1 1 0 0 1 0-2Z");
}
</style><path class="lduqzhb7x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:soap-dispenser-fill-sharp"} {...others} />);
}

export default Component;
