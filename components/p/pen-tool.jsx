import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mu17a3spy.css';
import '../../css/r/r_3_jjbdq.css';
import '../../css/t/t73iwmbss.css';
import '../../css/g/gz16p2-7w.css';
import '../../css/w/w76xmpyae.css';
import '../../css/k/kk6at7neb.css';
import '../../css/f/f5gxbfb8j.css';
import '../../css/q/q1txdpbte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mu17a3spy"/><path class="r_3_jjbdq"/><path class="t73iwmbss"/><path class="gz16p2-7w"/><path class="w76xmpyae"/><path class="kk6at7neb"/><path class="f5gxbfb8j"/><path class="q1txdpbte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pen-tool"} {...others} />);
}

export default Component;
