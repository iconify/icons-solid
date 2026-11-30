import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cog8ftb_g.css';
import '../../css/h/ho6ft7bqz.css';
import '../../css/r/rrzohjbez.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/p/pjhp_mbfh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cog8ftb_g"/><path class="ho6ft7bqz"/><path class="rrzohjbez"/><path class="lr02_ebwb"/><path class="cog8ftb_g"/><path class="pjhp_mbfh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:parking-meter-duotone"} {...others} />);
}

export default Component;
