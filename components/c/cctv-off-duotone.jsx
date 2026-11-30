import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cws_pbcsi.css';
import '../../css/y/y6l0rlbwx.css';
import '../../css/t/tkozy5quc.css';
import '../../css/z/zz86wobgl.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/g/gflairbtv.css';
import '../../css/m/m5a5tobhk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cws_pbcsi"/><path class="y6l0rlbwx"/><path class="tkozy5quc"/><path class="zz86wobgl"/><path class="sxs-rfblv"/><path class="gflairbtv"/><path class="m5a5tobhk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cctv-off-duotone"} {...others} />);
}

export default Component;
