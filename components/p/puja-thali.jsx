import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x1ha-ps6x.css';
import '../../css/h/hvjlmpbhk.css';
import '../../css/g/g2g04fgfg.css';
import '../../css/z/zwi-ro5dr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wm-k x1ha-ps6x"/><path class="hvjlmpbhk wm-k"/><path class="g2g04fgfg wm-a"/><path class="zwi-ro5dr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:puja-thali"} {...others} />);
}

export default Component;
