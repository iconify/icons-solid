import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zqgaz9b1d.css';
import '../../css/p/p64wffhvd.css';
import '../../css/v/vmcamzbxc.css';
import '../../css/q/q1q_4-b6y.css';
import '../../css/h/hiwpty1up.css';
import '../../css/p/p2odqpgas.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zqgaz9b1d"/><path class="p64wffhvd"/><path class="vmcamzbxc"/></g><path class="q1q_4-b6y"/><path class="hiwpty1up"/><path class="p2odqpgas"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-2-duotone"} {...others} />);
}

export default Component;
