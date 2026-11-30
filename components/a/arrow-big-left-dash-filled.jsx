import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b9x4yi3me.css';
import '../../css/o/o6-r4acuv.css';
import '../../css/p/pxb99sbqc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b9x4yi3me"/><path class="o6-r4acuv"/><path class="pxb99sbqc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-big-left-dash-filled"} {...others} />);
}

export default Component;
