import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/y/y_n3-ac6s.css';
import '../../css/b/brr1jpb5w.css';
import '../../css/r/rnflz1xkg.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rvyr4rrtx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="lr02_ebwb"/><path class="y_n3-ac6s"/><path class="brr1jpb5w"/><path class="rnflz1xkg"/><path class="sxs-rfblv"/><path class="rvyr4rrtx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mic-off-duotone"} {...others} />);
}

export default Component;
