import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zr74tbccd.css';
import '../../css/q/qyq8tbcjd.css';
import '../../css/h/hwwm80bid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zr74tbccd"/><path class="qyq8tbcjd"/><path class="hwwm80bid"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:apple"} {...others} />);
}

export default Component;
