import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oo956_4_j.css';
import '../../css/m/m8ym0nb1o.css';
import '../../css/k/kvz92tdru.css';
import '../../css/o/o_o5tvw8q.css';
import '../../css/o/oqfv9rb9x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oo956_4_j"/><path class="m8ym0nb1o"/><path class="kvz92tdru"/><path class="o_o5tvw8q"/><path class="oqfv9rb9x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tent-duotone"} {...others} />);
}

export default Component;
