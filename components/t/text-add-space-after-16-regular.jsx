import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":16,"height":16};
const content = `<style>.hydfbdbkj {
  fill: currentColor;
  d: path("M8 10.5a.5.5 0 0 1 .354.146l1.5 1.5a.5.5 0 1 1-.708.707L8 11.708l-1.146 1.146a.5.5 0 1 1-.708-.707l1.5-1.5l.077-.062A.5.5 0 0 1 8 10.5M13.5 7a.5.5 0 0 1 0 1h-11a.5.5 0 0 1 0-1zm0-4a.5.5 0 0 1 0 1h-11a.5.5 0 0 1 0-1z");
}
</style><path class="hydfbdbkj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:text-add-space-after-16-regular"} {...others} />);
}

export default Component;
