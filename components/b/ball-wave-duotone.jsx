import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w9hlx7bwi.css';
import '../../css/s/s56ivfbsu.css';
import '../../css/s/skdcvdbuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w9hlx7bwi"/><path class="s56ivfbsu"/><path class="skdcvdbuu"/><path class="w9hlx7bwi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ball-wave-duotone"} {...others} />);
}

export default Component;
