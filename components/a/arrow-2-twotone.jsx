import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ir8gwjb4s.css';
import '../../css/n/n-kd9nbyq.css';
import '../../css/v/vrnlm_zal.css';
import '../../css/c/ct885_sei.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ir8gwjb4s"/><path class="n-kd9nbyq"/></g><path class="vrnlm_zal"/><path class="ct885_sei"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-2-twotone"} {...others} />);
}

export default Component;
