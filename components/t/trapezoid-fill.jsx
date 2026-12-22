import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qtm2embns {
  fill: currentColor;
  d: path("M20.434 5.85A2 2 0 0 1 22 7.802v8.396a2 2 0 0 1-1.566 1.952L4.193 21.759A1.8 1.8 0 0 1 2 20V4a1.8 1.8 0 0 1 2.193-1.759Z");
}
</style><path class="qtm2embns"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:trapezoid-fill"} {...others} />);
}

export default Component;
