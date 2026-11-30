import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l_eb4_dpd.css';
import '../../css/g/gb8mhfbtv.css';
import '../../css/s/szudzk31g.css';
import '../../css/l/lfe90yj9e.css';
import '../../css/m/mpcfkfweh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l_eb4_dpd"/><path class="gb8mhfbtv"/><path class="szudzk31g"/><path class="lfe90yj9e"/><path class="mpcfkfweh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:signal"} {...others} />);
}

export default Component;
