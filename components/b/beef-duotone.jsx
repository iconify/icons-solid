import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yc12vib0p.css';
import '../../css/d/d5xqittvy.css';
import '../../css/e/ecuh0rbpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yc12vib0p"/><path class="yc12vib0p"/><path class="d5xqittvy"/><path class="ecuh0rbpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:beef-duotone"} {...others} />);
}

export default Component;
