import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t_j-e8bln.css';
import '../../css/f/fsgh9ubnr.css';
import '../../css/w/wtvptr35v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="t_j-e8bln"/><path class="fsgh9ubnr"/><path class="wtvptr35v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:smartphone-duotone"} {...others} />);
}

export default Component;
