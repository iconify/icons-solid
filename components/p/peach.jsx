import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ud_wtmb9t.css';
import '../../css/e/e3tozjbkd.css';
import '../../css/n/nizbodb2f.css';
import '../../css/u/uo6_64bia.css';
import '../../css/s/sw-9g5brk.css';
import '../../css/y/ylsv33bip.css';
import '../../css/g/gp1lp0b4d.css';
import '../../css/g/g-_iryyak.css';
import '../../css/r/r8k828b-p.css';
import '../../css/i/iwgui_2er.css';
import '../../css/s/sawx70b8a.css';
import '../../css/w/w1f-285rg.css';
import '../../css/m/m5vu1gbob.css';
import '../../css/o/on0pne5ak.css';
import '../../css/y/ypijmx_so.css';
import '../../css/d/d3cansb0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ud_wtmb9t wm-shadow"/><path class="e3tozjbkd wm-shadow"/><path class="nizbodb2f wm-a"/><path class="uo6_64bia wm-a"/><path class="sw-9g5brk wm-a"/><path class="wm-a ylsv33bip"/><path class="gp1lp0b4d wm-a"/><path class="g-_iryyak wm-k"/><path class="r8k828b-p wm-k"/><path class="iwgui_2er wm-k"/><path class="sawx70b8a wm-k"/><path class="w1f-285rg wm-shine"/><path class="m5vu1gbob wm-shine"/><path class="on0pne5ak wm-k"/><path class="wm-k ypijmx_so"/><path class="d3cansb0t wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:peach"} {...others} />);
}

export default Component;
