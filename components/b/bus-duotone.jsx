import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iic5vnadc.css';
import '../../css/a/a_o8hy1wq.css';
import '../../css/o/ot_cmtu_s.css';
import '../../css/d/dw5tb5b-h.css';
import '../../css/n/nypiqbbfk.css';
import '../../css/h/h1c3v-b1n.css';
import '../../css/k/k236njbwa.css';
import '../../css/i/iugk-7bxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="iic5vnadc"/><path class="a_o8hy1wq"/><path class="ot_cmtu_s"/><path class="dw5tb5b-h"/><path class="nypiqbbfk"/><path class="h1c3v-b1n"/><path class="k236njbwa"/><path class="a_o8hy1wq"/><path class="iugk-7bxf"/><path class="ot_cmtu_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bus-duotone"} {...others} />);
}

export default Component;
