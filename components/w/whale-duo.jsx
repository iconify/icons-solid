import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mufy77v5w.css';
import '../../css/t/tdqx9ubjv.css';
import '../../css/y/y22drkbnl.css';
import '../../css/o/o4_x6ebwp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mufy77v5w"/><path class="tdqx9ubjv wm-s"/><path class="y22drkbnl"/><path class="o4_x6ebwp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:whale-duo"} {...others} />);
}

export default Component;
