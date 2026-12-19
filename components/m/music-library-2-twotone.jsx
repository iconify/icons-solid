import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qnxvaybac.css';
import '../../css/y/y2tm3rb6c.css';
import '../../css/w/wtz5p1b_b.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/s9s2u1kjb.css';
import '../../css/z/zni2jvbbp.css';
import '../../css/l/l7ljxoboq.css';
import '../../css/a/af8y0bbal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qnxvaybac"/><path class="y2tm3rb6c"/><path class="wtz5p1b_b"/><g class="n52mgrb1s"><path class="s9s2u1kjb"/><path class="zni2jvbbp"/><path class="l7ljxoboq"/><path class="af8y0bbal"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-library-2-twotone"} {...others} />);
}

export default Component;
