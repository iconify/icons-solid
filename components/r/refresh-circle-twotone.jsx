import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xw7403cql.css';
import '../../css/q/q-xocmaak.css';
import '../../css/e/ezb70ab4l.css';
import '../../css/q/q-ew-q4we.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="xw7403cql"/><path class="q-xocmaak"/><path class="ezb70ab4l"/><path class="q-ew-q4we"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-circle-twotone"} {...others} />);
}

export default Component;
