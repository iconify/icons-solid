import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ioilykj6p.css';
import '../../css/r/roykyntwd.css';
import '../../css/g/ggcfx_i8m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ioilykj6p"/><path class="roykyntwd"/><path class="ggcfx_i8m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:user-clock-duotone"} {...others} />);
}

export default Component;
