import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/er3wdybup.css';
import '../../css/b/bxu1cz3kv.css';
import '../../css/y/y7xnnwirh.css';
import '../../css/e/ej0ry7bax.css';
import '../../css/k/k_q1w_b3v.css';
import '../../css/p/pase0ub_w.css';
import '../../css/y/ytawiljou.css';
import '../../css/l/lgcnbvtrd.css';
import '../../css/y/ycmeqbb3r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="er3wdybup wm-k"/><path class="bxu1cz3kv wm-k"/><path class="wm-k y7xnnwirh"/><path class="ej0ry7bax wm-shine"/><path class="k_q1w_b3v wm-k"/><path class="pase0ub_w wm-a"/><path class="wm-a ytawiljou"/><path class="lgcnbvtrd wm-a"/><path class="wm-a ycmeqbb3r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:shankh"} {...others} />);
}

export default Component;
