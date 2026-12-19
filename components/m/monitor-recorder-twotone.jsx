import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zhc-b6bfc.css';
import '../../css/x/xxb8wzt-k.css';
import '../../css/y/yz5bhj_5u.css';
import '../../css/l/lgu-s5bfi.css';
import '../../css/r/rwvmpvsdl.css';
import '../../css/g/g_z8fkbez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zhc-b6bfc"/><path class="xxb8wzt-k"/><path class="yz5bhj_5u"/><path class="lgu-s5bfi"/><path class="rwvmpvsdl"/><path class="g_z8fkbez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:monitor-recorder-twotone"} {...others} />);
}

export default Component;
