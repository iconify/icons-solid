import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/m_x8q4bzj.css';
import '../../css/x/xl-ngvbpl.css';
import '../../css/e/e87kp6bby.css';
import '../../css/r/rpfv3s0vj.css';
import '../../css/n/np-wzjyrh.css';
import '../../css/o/oew2gqqqq.css';
import '../../css/y/yj516mbht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="m_x8q4bzj"/><path class="xl-ngvbpl"/><path class="e87kp6bby"/><path class="rpfv3s0vj"/><path class="np-wzjyrh"/><path class="oew2gqqqq"/><path class="yj516mbht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:scan-qr-code"} {...others} />);
}

export default Component;
