import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ejnjzpbmg.css';
import '../../css/c/cnf6fnbyi.css';
import '../../css/e/eajinzbvc.css';
import '../../css/q/qim3obwhz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ejnjzpbmg"/><path class="cnf6fnbyi"/><path class="eajinzbvc"/><path class="qim3obwhz"/><path class="ejnjzpbmg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:coins-duotone"} {...others} />);
}

export default Component;
