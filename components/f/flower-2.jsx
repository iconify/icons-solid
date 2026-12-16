import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/k/krefnobpg.css';
import '../../css/q/qhjs4k6vw.css';
import '../../css/o/ow73vrbqv.css';
import '../../css/i/ifvcg5b2l.css';
import '../../css/z/zg2qeorcm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGiq9WseuB" x1="9" x2="15" y1="2.01" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGiq9WseuB)" class="krefnobpg"/><path class="qhjs4k6vw wm-a"/><path class="ow73vrbqv wm-shine"/><path class="ifvcg5b2l wm-shine"/><path class="wm-shine zg2qeorcm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:flower-2"} {...others} />);
}

export default Component;
