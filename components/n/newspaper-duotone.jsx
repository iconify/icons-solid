import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p0qr0fbdt.css';
import '../../css/g/ggewrd3dr.css';
import '../../css/d/dfzmwtikr.css';
import '../../css/l/lv7othvwk.css';
import '../../css/g/g3omjmmeq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="p0qr0fbdt"/><path class="ggewrd3dr"/><path class="dfzmwtikr"/><path class="lv7othvwk"/><path class="g3omjmmeq"/><path class="ggewrd3dr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:newspaper-duotone"} {...others} />);
}

export default Component;
