import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m_ytvbbrp.css';
import '../../css/p/peq39drvq.css';
import '../../css/b/bhft51b0j.css';
import '../../css/d/dj8xu-qll.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m_ytvbbrp"/><path class="peq39drvq"/><path class="bhft51b0j"/><path class="dj8xu-qll"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letter-q-duotone"} {...others} />);
}

export default Component;
