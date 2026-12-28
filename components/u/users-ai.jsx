import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/e/efz3dbczc.css';
import '../../css/a/aa99jbbyy.css';
import '../../css/q/q1a7eebdv.css';
import '../../css/f/fh-oiemih.css';
import '../../css/q/q4nh5htcu.css';
import '../../css/r/rv8l04xyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGZj0qTb6i" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="efz3dbczc"/><path class="aa99jbbyy"/></mask><mask id="SVGzuEhu7AQ" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="aa99jbbyy"/></mask></defs><g mask="url(#SVGZj0qTb6i)"><path class="q1a7eebdv"/></g><g mask="url(#SVGzuEhu7AQ)"><path class="fh-oiemih"/></g><path class="q4nh5htcu"/><path class="rv8l04xyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:users-ai"} {...others} />);
}

export default Component;
