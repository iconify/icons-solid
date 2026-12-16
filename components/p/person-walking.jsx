import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/j/j0iqdwlke.css';
import '../../css/l/lpigl5brg.css';
import '../../css/f/f_epjrybh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="j0iqdwlke wm-shadow"/><path class="lpigl5brg wm-shadow"/><path class="f_epjrybh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:person-walking"} {...others} />);
}

export default Component;
