import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dhym4dbnm.css';
import '../../css/q/qd3efnboj.css';
import '../../css/j/jbiq9pdaz.css';
import '../../css/g/go07ftb5g.css';
import '../../css/g/ges_sxbkl.css';
import '../../css/e/ey1undbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dhym4dbnm"/><path class="qd3efnboj"/><path class="jbiq9pdaz"/><path class="go07ftb5g"/><path class="ges_sxbkl"/><path class="ey1undbcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:equal-not-duotone"} {...others} />);
}

export default Component;
