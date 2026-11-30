import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/j/j5baogbem.css';
import '../../css/z/zvg3vyivl.css';
import '../../css/o/onqqh0b5x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="kgj-2cc9w"/><path class="j5baogbem"/><path class="zvg3vyivl"/><path class="onqqh0b5x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:receipt-indian-rupee-duotone"} {...others} />);
}

export default Component;
