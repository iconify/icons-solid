import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/n99u5-bno.css';
import '../../css/o/ov8oscbgs.css';
import '../../css/h/hv_z5bsbj.css';
import '../../css/o/o3ti5_b_p.css';
import '../../css/t/t7j7ez9-g.css';
import '../../css/s/su-b1olza.css';
import '../../css/l/l_12ppb7o.css';
import '../../css/j/jzwb4mcbe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="n99u5-bno"/><path class="ov8oscbgs"/><path class="hv_z5bsbj wm-shine"/><path class="o3ti5_b_p wm-k"/><path class="t7j7ez9-g wm-a"/><path class="su-b1olza"/><path class="l_12ppb7o"/><path class="jzwb4mcbe wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:candy-bucket"} {...others} />);
}

export default Component;
