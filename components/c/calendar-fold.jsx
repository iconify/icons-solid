import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xo_86yn2a.css';
import '../../css/h/hkvj5vbhf.css';
import '../../css/u/ux21visth.css';
import '../../css/c/cx165-bno.css';
import '../../css/p/pmfku6b2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow xo_86yn2a"/><path class="hkvj5vbhf wm-shadow"/><path class="ux21visth"/><path class="cx165-bno"/><path class="pmfku6b2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:calendar-fold"} {...others} />);
}

export default Component;
