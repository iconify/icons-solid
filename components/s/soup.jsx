import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mu_xp5b_v.css';
import '../../css/f/fweyk7bhz.css';
import '../../css/o/ooper9woq.css';
import '../../css/j/joswmyb-f.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="mu_xp5b_v"/><path class="fweyk7bhz"/><path class="ooper9woq"/><path class="joswmyb-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:soup"} {...others} />);
}

export default Component;
