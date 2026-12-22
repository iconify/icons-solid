import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yobz3k_8s.css';
import '../../css/l/lbq_m-8jk.css';
import '../../css/a/a2qpj5b-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="yobz3k_8s"/><path class="lbq_m-8jk"/><path class="a2qpj5b-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:chess-queen-duotone"} {...others} />);
}

export default Component;
