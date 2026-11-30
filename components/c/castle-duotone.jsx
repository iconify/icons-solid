import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/la3gz74ei.css';
import '../../css/m/m397o3k-p.css';
import '../../css/n/nthpyefor.css';
import '../../css/r/r39hy1b_w.css';
import '../../css/d/d7dmwdbtr.css';
import '../../css/i/iuinzbbnc.css';
import '../../css/y/yo0fh7iqu.css';
import '../../css/p/pe8bj1bxg.css';
import '../../css/e/ear4_hc2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="la3gz74ei"/><path class="m397o3k-p"/><path class="nthpyefor"/><path class="r39hy1b_w"/><path class="d7dmwdbtr"/><path class="iuinzbbnc"/><path class="yo0fh7iqu"/><path class="pe8bj1bxg"/><path class="ear4_hc2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:castle-duotone"} {...others} />);
}

export default Component;
