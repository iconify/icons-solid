import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/t1l54vtmu.css';
import '../../css/e/er41xubsz.css';
import '../../css/s/stndlcwnu.css';
import '../../css/t/t_ui_qbjl.css';
import '../../css/m/m1wyev29g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="t1l54vtmu"/><path class="er41xubsz wm-shine"/><path class="stndlcwnu wm-k"/><path class="t_ui_qbjl wm-a"/><path class="m1wyev29g wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:swords"} {...others} />);
}

export default Component;
