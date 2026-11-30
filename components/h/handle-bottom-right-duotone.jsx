import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/drosx-f4c.css';
import '../../css/t/tana2bs1y.css';
import '../../css/m/mzaatvbfv.css';
import '../../css/h/hsaq_kbtv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="drosx-f4c"/><path class="tana2bs1y"/><path class="mzaatvbfv"/><path class="hsaq_kbtv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:handle-bottom-right-duotone"} {...others} />);
}

export default Component;
