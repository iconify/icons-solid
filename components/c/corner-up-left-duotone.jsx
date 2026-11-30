import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/atwyfkbcw.css';
import '../../css/l/lntmlsbgf.css';
import '../../css/u/u_yk9hb_v.css';
import '../../css/j/j6tc-lboc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="atwyfkbcw"/><path class="lntmlsbgf"/><path class="u_yk9hb_v"/><path class="j6tc-lboc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:corner-up-left-duotone"} {...others} />);
}

export default Component;
