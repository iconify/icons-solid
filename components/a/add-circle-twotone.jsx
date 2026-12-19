import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvo7txbkg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xn4zvpbmt.css';
import '../../css/d/dv6re0b-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wvo7txbkg"/><g class="n52mgrb1s"><path class="xn4zvpbmt"/><path class="dv6re0b-t"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:add-circle-twotone"} {...others} />);
}

export default Component;
