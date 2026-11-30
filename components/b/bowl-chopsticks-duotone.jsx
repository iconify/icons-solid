import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d277vk1kz.css';
import '../../css/y/y7i0kwb0e.css';
import '../../css/x/xez4mb_rj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="d277vk1kz"/><path class="y7i0kwb0e"/><path class="xez4mb_rj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bowl-chopsticks-duotone"} {...others} />);
}

export default Component;
