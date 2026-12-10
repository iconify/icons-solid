import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.n58zz3diz {
  fill: currentColor;
  d: path("M11.725 16.082a.5.5 0 0 1 .629.064l2.5 2.5a.5.5 0 1 1-.707.707L12 17.208l-2.146 2.146a.5.5 0 1 1-.708-.707l2.5-2.5zM20.5 12a.5.5 0 0 1 0 1h-17a.5.5 0 0 1 0-1zm0-6a.5.5 0 0 1 0 1h-17a.5.5 0 0 1 0-1z");
}
</style><path class="n58zz3diz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:text-add-space-after-24-light"} {...others} />);
}

export default Component;
