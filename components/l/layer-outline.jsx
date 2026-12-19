import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mgw-n8odj.css';
import '../../css/q/q0mbxmboc.css';
import '../../css/c/cwjamgbvm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mgw-n8odj"/><path class="q0mbxmboc"/><path class="cwjamgbvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:layer-outline"} {...others} />);
}

export default Component;
