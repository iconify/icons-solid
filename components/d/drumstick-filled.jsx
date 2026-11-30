import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zb4j08ljp.css';
import '../../css/m/m0hm6ki6x.css';
import '../../css/s/s66x2ubmk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zb4j08ljp"/><path class="m0hm6ki6x"/><path class="s66x2ubmk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:drumstick-filled"} {...others} />);
}

export default Component;
