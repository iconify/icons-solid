import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ieh3s1z2p {
  fill: currentColor;
  d: path("M16.75 19a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1 0-1.5zm0-4a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1 0-1.5zm3.5-4a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1 0-1.5zm-3.5-4a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1 0-1.5zm0-4a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1 0-1.5z");
}
</style><path class="ieh3s1z2p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:divider-horizontal-text-24-regular"} {...others} />);
}

export default Component;
