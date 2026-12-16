import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gd8_g9blg.css';
import '../../css/l/l2h7nlbte.css';
import '../../css/j/j5vj5ejje.css';
import '../../css/d/di9fpubjq.css';
import '../../css/m/mp3oaccyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="gd8_g9blg wm-shadow"/><path class="l2h7nlbte wm-shadow"/><path class="j5vj5ejje"/><path class="di9fpubjq"/><path class="mp3oaccyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avocado"} {...others} />);
}

export default Component;
