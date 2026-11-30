import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kcvxqzbbl.css';
import '../../css/i/ivagpu9bt.css';
import '../../css/x/xodju9bvn.css';
import '../../css/d/d8ybalb0b.css';
import '../../css/q/q6__uqq9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kcvxqzbbl"/><path class="ivagpu9bt"/><path class="xodju9bvn"/><path class="d8ybalb0b"/><path class="q6__uqq9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:squirrel-duotone"} {...others} />);
}

export default Component;
