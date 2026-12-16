import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/b-fdzdbra.css';
import '../../css/g/g-lwokbtk.css';
import '../../css/r/rtt3o_b2q.css';
import '../../css/u/uekni5bsq.css';
import '../../css/r/rs2oifbza.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="b-fdzdbra wm-deco"/><path class="g-lwokbtk wm-deco"/><path class="rtt3o_b2q wm-deco"/><path class="uekni5bsq"/><path class="rs2oifbza"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:plumbob-blueprint"} {...others} />);
}

export default Component;
