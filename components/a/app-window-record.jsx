import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s2oyvmb7s.css';
import '../../css/j/jfq1sab3w.css';
import '../../css/o/o827z_x6g.css';
import '../../css/g/guqzo297p.css';
import '../../css/u/u7au90b8v.css';
import '../../css/i/it73vmcph.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s2oyvmb7s"/><path class="jfq1sab3w"/><path class="o827z_x6g"/><path class="guqzo297p"/><path class="u7au90b8v"/><path class="it73vmcph"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:app-window-record"} {...others} />);
}

export default Component;
