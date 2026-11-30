import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/si1p-b0_j.css';
import '../../css/l/l_9_psbce.css';
import '../../css/d/d56_pbcee.css';
import '../../css/x/xslfg2evh.css';
import '../../css/r/rjrs_5bsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="si1p-b0_j"/><path class="l_9_psbce"/><path class="d56_pbcee"/><path class="xslfg2evh"/><path class="rjrs_5bsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:margin-duotone"} {...others} />);
}

export default Component;
