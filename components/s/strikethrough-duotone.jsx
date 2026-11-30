import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q0-g97byr.css';
import '../../css/o/o8_c6ltfu.css';
import '../../css/o/o4lo7bblt.css';
import '../../css/a/amazjdfhw.css';
import '../../css/j/jt5x1n12w.css';
import '../../css/x/xzs7s1bdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q0-g97byr"/><path class="o8_c6ltfu"/><path class="o4lo7bblt"/><path class="amazjdfhw"/><path class="jt5x1n12w"/><path class="xzs7s1bdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:strikethrough-duotone"} {...others} />);
}

export default Component;
