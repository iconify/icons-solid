import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j85aj7b1i.css';
import '../../css/e/e2_g58t-h.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="j85aj7b1i"/><path class="e2_g58t-h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pk-1x1"} {...others} />);
}

export default Component;
