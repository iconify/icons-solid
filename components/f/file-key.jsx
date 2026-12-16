import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oyiiq0ywa.css';
import '../../css/u/u6nh349ro.css';
import '../../css/z/zjcwi0bsy.css';
import '../../css/i/ix3zvobgf.css';
import '../../css/r/rat30jy_g.css';
import '../../css/d/dmksydk0c.css';
import '../../css/d/dqbug9m9w.css';
import '../../css/t/t0yrejbdh.css';
import '../../css/z/z29bodfqz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oyiiq0ywa wm-k"/><path class="u6nh349ro wm-k"/><path class="wm-k zjcwi0bsy"/><path class="ix3zvobgf wm-k"/><path class="rat30jy_g wm-shine"/><path class="dmksydk0c wm-a"/><path class="dqbug9m9w wm-a"/><path class="t0yrejbdh wm-a"/><path class="wm-a z29bodfqz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:file-key"} {...others} />);
}

export default Component;
