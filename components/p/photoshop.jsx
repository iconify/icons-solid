import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxyheqb6v.css';
import '../../css/x/xucbutgcp.css';
import '../../css/s/s4lz96dpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pxyheqb6v"/><path class="xucbutgcp"/><path class="s4lz96dpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:photoshop"} {...others} />);
}

export default Component;
