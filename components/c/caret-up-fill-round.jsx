import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.k20dsztfj {
  fill: currentColor;
  d: path("M15 15H9a1.416 1.416 0 0 1-1-2.414L10.586 10a2 2 0 0 1 2.828 0L16 12.586A1.416 1.416 0 0 1 15 15");
}
</style><path class="k20dsztfj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:caret-up-fill-round"} {...others} />);
}

export default Component;
