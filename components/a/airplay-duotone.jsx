import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ucliq4bwc.css';
import '../../css/j/jncxi5hdb.css';
import '../../css/m/mptcd8b5i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ucliq4bwc"/><path class="jncxi5hdb"/><path class="mptcd8b5i"/><path class="jncxi5hdb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:airplay-duotone"} {...others} />);
}

export default Component;
