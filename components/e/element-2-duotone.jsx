import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fh4lmqtdw.css';
import '../../css/r/rlu_vy3cp.css';
import '../../css/h/hoc-fkbro.css';
import '../../css/c/csu25ibol.css';
import '../../css/i/i0fdzv-hk.css';
import '../../css/r/roqxzx78j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fh4lmqtdw"/><path class="rlu_vy3cp"/><path class="hoc-fkbro"/></g><path class="csu25ibol"/><path class="i0fdzv-hk"/><path class="roqxzx78j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-2-duotone"} {...others} />);
}

export default Component;
