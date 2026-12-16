import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/n/n9iz0pywf.css';
import '../../css/n/n6h--pboe.css';
import '../../css/x/x5_az9x8u.css';
import '../../css/t/t28depb4v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="n9iz0pywf wm-deco"/><path class="n6h--pboe wm-k"/><path class="wm-a x5_az9x8u"/><path class="t28depb4v wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tornado-blueprint"} {...others} />);
}

export default Component;
