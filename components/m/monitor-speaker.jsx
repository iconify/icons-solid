import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/yudw5kb0o.css';
import '../../css/c/cj3ukwbpd.css';
import '../../css/p/plx_iu8-c.css';
import '../../css/r/rzk02_bbf.css';
import '../../css/o/o29ljwnvt.css';
import '../../css/i/ifhh72bbc.css';
import '../../css/y/ylpm_9scq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow yudw5kb0o"/><path class="cj3ukwbpd"/><path class="plx_iu8-c"/><path class="rzk02_bbf"/><path class="o29ljwnvt wm-s"/><path class="ifhh72bbc"/><path class="wm-s ylpm_9scq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:monitor-speaker"} {...others} />);
}

export default Component;
