import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zxymiqw1x.css';
import '../../css/m/mr8w8dbue.css';
import '../../css/g/gb172vbac.css';
import '../../css/j/jpnpsxbny.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zxymiqw1x"/><path class="mr8w8dbue"/><path class="gb172vbac"/><path class="jpnpsxbny"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-charging-outline"} {...others} />);
}

export default Component;
