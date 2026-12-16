import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m2ctuqbrs.css';
import '../../css/b/bq3ts__ko.css';
import '../../css/y/yupu_7b9c.css';
import '../../css/j/j4gg7y4la.css';
import '../../css/q/q6cpk433d.css';
import '../../css/h/h5q895bee.css';
import '../../css/t/t07iufhkv.css';
import '../../css/n/n_qd_1-4u.css';
import '../../css/b/bff0f18-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="m2ctuqbrs wm-k"/><path class="bq3ts__ko wm-k"/><path class="wm-k yupu_7b9c"/><path class="j4gg7y4la wm-k"/><path class="q6cpk433d wm-shine"/><path class="h5q895bee wm-k"/><path class="t07iufhkv wm-k"/><path class="n_qd_1-4u wm-k"/><path class="bff0f18-l wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:message-circle-warning"} {...others} />);
}

export default Component;
