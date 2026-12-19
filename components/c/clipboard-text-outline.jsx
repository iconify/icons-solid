import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/ga476kbmy.css';
import '../../css/w/wj40qj2we.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/e/eq2gdcbxn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ga476kbmy"/><path class="wj40qj2we"/><path class="z3xgsmbkk"/><path class="eq2gdcbxn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-text-outline"} {...others} />);
}

export default Component;
