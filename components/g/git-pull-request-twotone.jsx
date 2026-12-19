import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ipzejuxrp.css';
import '../../css/k/k7zt25_qs.css';
import '../../css/m/mwnrlubap.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/q/qd5uemblr.css';
import '../../css/o/oj8s7ubgh.css';
import '../../css/l/l56gjzbzm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ipzejuxrp"/><path class="k7zt25_qs"/><path class="mwnrlubap"/><g class="n52mgrb1s"><path class="qd5uemblr"/><path class="oj8s7ubgh"/><path class="l56gjzbzm"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:git-pull-request-twotone"} {...others} />);
}

export default Component;
