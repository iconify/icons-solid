import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hyucp1-6y.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/kk7ttkb0h.css';
import '../../css/c/c_lfo-b7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="hyucp1-6y"/><g class="n52mgrb1s"><path class="kk7ttkb0h"/><path class="c_lfo-b7x"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:kyber-network-knc-twotone"} {...others} />);
}

export default Component;
