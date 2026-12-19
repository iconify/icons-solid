import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ax6_z4bov.css';
import '../../css/i/ils-ecbef.css';
import '../../css/t/tkrj--b-u.css';
import '../../css/w/wwg59sbjg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ax6_z4bov"/><path class="ils-ecbef"/><path class="tkrj--b-u"/><path class="wwg59sbjg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-2-bold"} {...others} />);
}

export default Component;
