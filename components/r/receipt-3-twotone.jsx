import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/enit8pr6o.css';
import '../../css/p/pwn62jbdx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="enit8pr6o"/><path class="pwn62jbdx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-3-twotone"} {...others} />);
}

export default Component;
