import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m85gjobke.css';
import '../../css/g/gq3xg2btq.css';
import '../../css/m/m62jd9vdd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m85gjobke"/><path class="gq3xg2btq"/><path class="m62jd9vdd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layers-2-filled"} {...others} />);
}

export default Component;
