import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/r/rex6a3bkq.css';
import '../../css/z/z_gnpdk3e.css';
import '../../css/g/g_q38dqft.css';
import '../../css/r/rv8l04xyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="rex6a3bkq"/></g><g mask="url(#SVG4cLVzcXH)"><path class="z_gnpdk3e"/></g><g mask="url(#SVG4cLVzcXH)"><path class="g_q38dqft"/></g><path class="rv8l04xyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-ai"} {...others} />);
}

export default Component;
