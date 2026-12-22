import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.aqfs9csgr {
  fill: currentColor;
  d: path("M12.01 2a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm-4.5 1.206a1 1 0 1 1 0 2H7.5a1 1 0 0 1 0-2Zm9 0a1 1 0 1 1 0 2h-.01a1 1 0 0 1 0-2ZM4.216 6.5a1 1 0 0 1 0 2h-.01a1 1 0 1 1 0-2Zm15.588 0a1 1 0 1 1 0 2h-.01a1 1 0 0 1 0-2ZM3.01 11a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2ZM21 11a1 1 0 0 1 0 2h-.01a1 1 0 0 1 0-2ZM4.216 15.5a1 1 0 0 1 0 2h-.01a1 1 0 1 1 0-2Zm15.588 0a1 1 0 1 1 0 2h-.01a1 1 0 0 1 0-2ZM7.51 18.794a1 1 0 0 1 0 2H7.5a1 1 0 1 1 0-2Zm9 0a1 1 0 0 1 0 2h-.01a1 1 0 1 1 0-2ZM12.01 20a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Z");
}
</style><path class="aqfs9csgr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:circle-dotted-bulk-sharp"} {...others} />);
}

export default Component;
