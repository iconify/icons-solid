import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yk_ob81fc.css';
import '../../css/j/jb44dovrd.css';
import '../../css/x/x7edwmc1t.css';
import '../../css/r/r7unn7vbo.css';
import '../../css/d/d-mlnlblx.css';
import '../../css/t/t_rlr9bkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yk_ob81fc"/><path class="jb44dovrd"/><path class="x7edwmc1t"/></g><path class="r7unn7vbo"/><path class="d-mlnlblx"/><path class="t_rlr9bkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wind-2-duotone"} {...others} />);
}

export default Component;
