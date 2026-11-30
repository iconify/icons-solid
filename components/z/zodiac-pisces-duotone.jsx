import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nspudvbbp.css';
import '../../css/v/vhh7yqq9n.css';
import '../../css/d/dnlaur4oq.css';
import '../../css/w/wsc0kdb9y.css';
import '../../css/v/v2_g7vh0j.css';
import '../../css/c/c3-0pdudf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nspudvbbp"/><path class="vhh7yqq9n"/><path class="dnlaur4oq"/><path class="wsc0kdb9y"/><path class="v2_g7vh0j"/><path class="c3-0pdudf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-pisces-duotone"} {...others} />);
}

export default Component;
