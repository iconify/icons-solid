import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vctdosrsj.css';
import '../../css/x/xvuzlwbdx.css';
import '../../css/f/f91m4bcxy.css';
import '../../css/y/ydsh4-06k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vctdosrsj"/><path class="xvuzlwbdx"/><path class="f91m4bcxy"/><path class="ydsh4-06k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:owl"} {...others} />);
}

export default Component;
