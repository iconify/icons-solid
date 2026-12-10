import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.njiiqpmtg {
  fill: currentColor;
  d: path("M16.5 19a1 1 0 1 1 0 2h-9a1 1 0 1 1 0-2zm0-4a1 1 0 1 1 0 2h-9a1 1 0 1 1 0-2zm3.5-4a1 1 0 1 1 0 2H4a1 1 0 1 1 0-2zm-3.5-4a1 1 0 1 1 0 2h-9a1 1 0 0 1 0-2zm0-4a1 1 0 1 1 0 2h-9a1 1 0 0 1 0-2z");
}
</style><path class="njiiqpmtg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:divider-horizontal-text-24-filled"} {...others} />);
}

export default Component;
