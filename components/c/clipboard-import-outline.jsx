import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/p/p_l2962lg.css';
import '../../css/b/bsp5-ibpe.css';
import '../../css/i/il02gd1xg.css';
import '../../css/j/jy4vitbex.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z3xgsmbkk"/><path class="p_l2962lg"/><path class="bsp5-ibpe"/><path class="il02gd1xg"/><path class="jy4vitbex"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-import-outline"} {...others} />);
}

export default Component;
