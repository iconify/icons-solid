import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ncg7rs53l {
  fill: currentColor;
  d: path("M6 2h12a3 3 0 0 1 3 3v15a1.616 1.616 0 0 1-2.342 1.447L16 20.118l-3.106 1.553a2 2 0 0 1-1.788 0L8 20.118l-2.658 1.329A1.618 1.618 0 0 1 3 20V5a3 3 0 0 1 3-3m2 4a1 1 0 0 0 0 2h8a1 1 0 0 0 0-2Zm0 4a1 1 0 0 0 0 2h8a1 1 0 0 0 0-2Zm0 4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2Z");
}
</style><path class="ncg7rs53l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:receipt-fill"} {...others} />);
}

export default Component;
