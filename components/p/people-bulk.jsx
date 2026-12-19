import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ufqd73bwy.css';
import '../../css/d/d0l6_db_a.css';
import '../../css/i/ixrm5zb9x.css';
import '../../css/n/nmqlc7zwx.css';
import '../../css/r/r8ynrth2x.css';
import '../../css/c/cc40ff2th.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ufqd73bwy"/><path class="d0l6_db_a"/><path class="ixrm5zb9x"/><path class="nmqlc7zwx"/><path class="r8ynrth2x"/><path class="cc40ff2th"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:people-bulk"} {...others} />);
}

export default Component;
