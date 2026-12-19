import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/u1_-zqhqi.css';
import '../../css/f/fv00kp75v.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/u/u_26xobdc.css';
import '../../css/j/juuk1fbqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="u1_-zqhqi"/><path class="fv00kp75v"/></g><path class="y-bm-6g9s"/><path class="u_26xobdc"/><path class="juuk1fbqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-receive-twotone"} {...others} />);
}

export default Component;
