import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zvdxz8mse.css';
import '../../css/y/yx39wk4vv.css';
import '../../css/a/aw40ppbkl.css';
import '../../css/b/blw_bm59p.css';
import '../../css/w/wqluvdbef.css';
import '../../css/l/lqubw50or.css';
import '../../css/w/wkmt2ih6e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGA4wdxcjl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zvdxz8mse"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yx39wk4vv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aw40ppbkl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="blw_bm59p"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wqluvdbef"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lqubw50or"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wkmt2ih6e"/></g></mask><rect mask="url(#SVGA4wdxcjl)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:telescope-filled"} {...others} />);
}

export default Component;
