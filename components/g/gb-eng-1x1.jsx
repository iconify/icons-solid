import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/q/qufsl5bwz.css';
import '../../css/o/o4eh1mxca.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="qufsl5bwz"/><path class="o4eh1mxca"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gb-eng-1x1"} {...others} />);
}

export default Component;
