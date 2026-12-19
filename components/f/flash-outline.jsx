import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u_lmcdb3r.css';
import '../../css/l/lguq2oa1a.css';
import '../../css/s/s_8kazbqk.css';
import '../../css/v/vm-3mxb3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="u_lmcdb3r"/><path class="lguq2oa1a"/><path class="s_8kazbqk"/><path class="vm-3mxb3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-outline"} {...others} />);
}

export default Component;
