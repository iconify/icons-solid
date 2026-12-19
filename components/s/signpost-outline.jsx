import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x6g12wbsa.css';
import '../../css/w/whno-mbvl.css';
import '../../css/w/wnxmo9b8x.css';
import '../../css/a/axpk68-xk.css';
import '../../css/c/cfcaosbqc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x6g12wbsa"/><path class="whno-mbvl"/><path class="wnxmo9b8x"/><path class="axpk68-xk"/><path class="cfcaosbqc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:signpost-outline"} {...others} />);
}

export default Component;
