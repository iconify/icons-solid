import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.z2stinwoh {
  fill: currentColor;
  d: path("M10 12a2 2 0 1 1 3.999-.001A2 2 0 0 1 10 12");
}
</style><path class="z2stinwoh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:dot-fill-round"} {...others} />);
}

export default Component;
