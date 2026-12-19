import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uoxda64qe.css';
import '../../css/z/zxymiqw1x.css';
import '../../css/o/o1-anbv4i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uoxda64qe"/><path class="zxymiqw1x"/><path class="o1-anbv4i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-empty-2-outline"} {...others} />);
}

export default Component;
