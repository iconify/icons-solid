import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/ucrd6bbtm.css';
import '../../css/w/wt9--5smo.css';
import '../../css/f/fb-ml5axb.css';
import '../../css/u/uifm_x2lc.css';
import '../../css/g/g_xbm384g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ucrd6bbtm"/><path class="wt9--5smo"/><path class="fb-ml5axb"/><path class="uifm_x2lc"/><path class="g_xbm384g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:note"} {...others} />);
}

export default Component;
