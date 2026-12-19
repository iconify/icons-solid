import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m5b1pvzzl.css';
import '../../css/f/f8pd37bfv.css';
import '../../css/j/jbxlrgbvx.css';
import '../../css/g/gesvnwbjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m5b1pvzzl"/><path class="f8pd37bfv"/><path class="jbxlrgbvx"/><path class="gesvnwbjk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-3-bold"} {...others} />);
}

export default Component;
