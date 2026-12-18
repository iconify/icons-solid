import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/w/wwtnnn4wd.css';
import '../../css/p/pz7lnjc0a.css';
import '../../css/d/d4mlk4b2k.css';
import '../../css/c/cwc0jac7b.css';
import '../../css/e/ekrt5nbiy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG3BKaCb8t" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="wwtnnn4wd"/></mask></defs><g mask="url(#SVG3BKaCb8t)"><path class="pz7lnjc0a"/></g><path class="d4mlk4b2k"/><path class="cwc0jac7b"/><path class="ekrt5nbiy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendars"} {...others} />);
}

export default Component;
