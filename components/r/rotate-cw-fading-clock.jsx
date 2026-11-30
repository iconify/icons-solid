import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ih9sbbcpy.css';
import '../../css/p/pd_ckbbhx.css';
import '../../css/w/w0a22qgjp.css';
import '../../css/q/qqf9tubgg.css';
import '../../css/x/x0_4g4b1y.css';
import '../../css/b/b_dv65b8k.css';
import '../../css/z/zx8u8tb-v.css';
import '../../css/p/p5cf5n9-c.css';
import '../../css/p/ps4ivqh1v.css';
import '../../css/x/xsqgf-b4z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ih9sbbcpy"/><path class="pd_ckbbhx"/><path class="w0a22qgjp"/><path class="qqf9tubgg"/><path class="x0_4g4b1y"/><path class="b_dv65b8k"/><path class="zx8u8tb-v"/><path class="p5cf5n9-c"/><path class="ps4ivqh1v"/><path class="xsqgf-b4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rotate-cw-fading-clock"} {...others} />);
}

export default Component;
