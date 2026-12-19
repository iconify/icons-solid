import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g3gun1dsz.css';
import '../../css/i/ija90tbdw.css';
import '../../css/u/uxpt57bbc.css';
import '../../css/e/ebn2ajk_e.css';
import '../../css/p/pu9w-actg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g3gun1dsz"/><path class="ija90tbdw"/><path class="uxpt57bbc"/><path class="ebn2ajk_e"/><path class="pu9w-actg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:format-square-bulk"} {...others} />);
}

export default Component;
