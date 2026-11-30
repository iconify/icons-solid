import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/k/ka33u2bhe.css';
import '../../css/a/a8134kb-k.css';
import '../../css/l/ll-kh-bvh.css';
import '../../css/u/uii-qib3b.css';
import '../../css/v/v94u-l3rs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ka33u2bhe"/><path class="a8134kb-k"/><path class="ll-kh-bvh"/><path class="uii-qib3b"/><path class="v94u-l3rs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rose-duotone"} {...others} />);
}

export default Component;
