import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xv4v1gtsc.css';
import '../../css/r/rbo_r-bgx.css';
import '../../css/v/vi42nybxf.css';
import '../../css/i/iihnp8ezj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xv4v1gtsc"/><path class="rbo_r-bgx"/><path class="vi42nybxf"/><path class="iihnp8ezj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu-board-bold"} {...others} />);
}

export default Component;
