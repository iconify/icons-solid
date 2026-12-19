import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z15eqwb2b.css';
import '../../css/m/m5b1pvzzl.css';
import '../../css/j/jbxlrgbvx.css';
import '../../css/g/gesvnwbjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z15eqwb2b"/><path class="m5b1pvzzl"/><path class="jbxlrgbvx"/><path class="gesvnwbjk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-plus-bold"} {...others} />);
}

export default Component;
