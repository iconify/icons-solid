import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.w1-i_3bdo {
  fill: currentColor;
  d: path("M18.15 20.434A2 2 0 0 1 16.198 22H4a1.8 1.8 0 0 1-1.759-2.193L5.85 3.566A2 2 0 0 1 7.802 2H20a1.8 1.8 0 0 1 1.759 2.193Z");
}
</style><path class="w1-i_3bdo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:parallelogram-fill"} {...others} />);
}

export default Component;
