import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vz3t3ybuh.css';
import '../../css/v/v7vqb1wyq.css';
import '../../css/r/r0sxcbb7o.css';
import '../../css/m/m2mpwg9wv.css';
import '../../css/g/g511ud8vr.css';
import '../../css/z/zt02gnbgx.css';
import '../../css/s/stpqw1bni.css';
import '../../css/u/uwriv_v6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vz3t3ybuh"/><path class="v7vqb1wyq"/><path class="r0sxcbb7o"/><path class="m2mpwg9wv"/></g><path class="g511ud8vr"/><path class="zt02gnbgx"/><path class="stpqw1bni"/><path class="uwriv_v6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-2-school-learning-duotone"} {...others} />);
}

export default Component;
