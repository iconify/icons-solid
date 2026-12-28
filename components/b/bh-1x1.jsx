import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/f/fei28g8sw.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="fei28g8sw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bh-1x1"} {...others} />);
}

export default Component;
