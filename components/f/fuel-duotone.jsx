import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eeo633mzp.css';
import '../../css/p/posl6sb9a.css';
import '../../css/q/q8jp5sbvo.css';
import '../../css/l/lbs696vkk.css';
import '../../css/i/ip2r6tb2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="eeo633mzp"/><path class="posl6sb9a"/><path class="q8jp5sbvo"/><path class="lbs696vkk"/><path class="ip2r6tb2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fuel-duotone"} {...others} />);
}

export default Component;
