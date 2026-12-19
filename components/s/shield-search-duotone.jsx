import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/my9d_to0r.css';
import '../../css/y/y9-l1q6vy.css';
import '../../css/t/t7ap2xf9g.css';
import '../../css/u/uz7-mtbwu.css';
import '../../css/u/utirl53zf.css';
import '../../css/n/ns2z7dmuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="my9d_to0r"/><path class="y9-l1q6vy"/><path class="t7ap2xf9g"/></g><path class="uz7-mtbwu"/><path class="utirl53zf"/><path class="ns2z7dmuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-search-duotone"} {...others} />);
}

export default Component;
