import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.oqugk8bxi {
  fill: currentColor;
  d: path("M15.618 6H8.382L7.106 3.447A1 1 0 0 1 8 2h8a1 1 0 0 1 .894 1.447Zm-.231 2l2.562 7.684c.119.359.026.755-.242 1.023l-5 5a1 1 0 0 1-1.414 0l-5-5a1 1 0 0 1-.242-1.023L8.613 8Z");
}
</style><path class="oqugk8bxi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:tie-fill-sharp"} {...others} />);
}

export default Component;
