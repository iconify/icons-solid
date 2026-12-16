import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/glq-1qbjg.css';
import '../../css/c/c_60web6y.css';
import '../../css/k/kkwru98bi.css';
import '../../css/h/hns__zbjf.css';
import '../../css/j/j30qw3b6q.css';
import '../../css/v/vr62lqbrg.css';
import '../../css/f/f3blycb_e.css';
import '../../css/j/j_nr6mb7f.css';
import '../../css/t/tuc26fb7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="glq-1qbjg"/><path class="c_60web6y"/><path class="kkwru98bi wm-shine"/><path class="hns__zbjf wm-k"/><path class="j30qw3b6q wm-a"/><path class="vr62lqbrg wm-s"/><path class="f3blycb_e"/><path class="j_nr6mb7f"/><path class="tuc26fb7j wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:alarm-clock-check"} {...others} />);
}

export default Component;
