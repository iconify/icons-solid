import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h77l56x-o.css';
import '../../css/s/sth58obfu.css';
import '../../css/l/lqrvfdczb.css';
import '../../css/d/dgfiv57yg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h77l56x-o"/><path class="sth58obfu"/><path class="lqrvfdczb wm-a"/><path class="dgfiv57yg wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sky-lantern-duo"} {...others} />);
}

export default Component;
