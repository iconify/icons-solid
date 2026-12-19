import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hhxdcdc6j.css';
import '../../css/h/hyplvs3-r.css';
import '../../css/w/w56up-b0j.css';
import '../../css/z/zj3a4pw1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hhxdcdc6j"/><path class="hyplvs3-r"/><path class="w56up-b0j"/><path class="zj3a4pw1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:story-bold"} {...others} />);
}

export default Component;
