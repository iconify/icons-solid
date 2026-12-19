import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/k/ki55a_g3g.css';
import '../../css/c/csfi96wof.css';
import '../../css/h/hqi5tsk0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="ki55a_g3g"/><path class="csfi96wof"/><path class="hqi5tsk0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-square-outline"} {...others} />);
}

export default Component;
