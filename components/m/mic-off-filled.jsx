import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/y/y_n3-ac6s.css';
import '../../css/b/brr1jpb5w.css';
import '../../css/r/rnflz1xkg.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rvyr4rrtx.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGmlJ8cdgD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lr02_ebwb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y_n3-ac6s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="brr1jpb5w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rnflz1xkg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rvyr4rrtx"/></g></mask><rect mask="url(#SVGmlJ8cdgD)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mic-off-filled"} {...others} />);
}

export default Component;
