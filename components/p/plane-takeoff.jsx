import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/yb6d_ybnf.css';
import '../../css/x/xvmbadcnu.css';
import '../../css/p/pmdgsqb7h.css';
import '../../css/t/tutsp2n7d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow yb6d_ybnf"/><path class="wm-shadow xvmbadcnu"/><path class="pmdgsqb7h"/><path class="tutsp2n7d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:plane-takeoff"} {...others} />);
}

export default Component;
