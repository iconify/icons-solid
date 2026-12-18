import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-hsyyrqk.css';
import '../../css/n/nad-xkqoa.css';
import '../../css/c/cfl0euwxn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="n-hsyyrqk"/><path class="nad-xkqoa"/><path class="cfl0euwxn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bluetooth-connected"} {...others} />);
}

export default Component;
