import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/z/z8qvgdb-r.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/s/s99kn_i8f.css';
import '../../css/u/ue1-xjb6q.css';
import '../../css/h/hw-hvbwtz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGfPGeTdel" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="z8qvgdb-r"/></mask></defs><g mask="url(#SVGfPGeTdel)"><path class="e6bi-eb6z"/></g><g mask="url(#SVGfPGeTdel)"><path class="s99kn_i8f"/></g><path class="ue1-xjb6q"/><path class="hw-hvbwtz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar-clock"} {...others} />);
}

export default Component;
