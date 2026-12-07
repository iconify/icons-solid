import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bdtzdnbgt.css';
import '../../css/s/s5m3_wgyn.css';
import '../../css/i/iyj065pyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bdtzdnbgt"/><path class="s5m3_wgyn"/><path class="iyj065pyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:ice-skate-duotone"} {...others} />);
}

export default Component;
