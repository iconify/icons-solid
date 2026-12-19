import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ltucckbhg.css';
import '../../css/r/ricmdxwbp.css';
import '../../css/o/od2rfnbhy.css';
import '../../css/i/ijy_ecc-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path pathLength="100" class="ltucckbhg"/><path class="ricmdxwbp"/><path class="od2rfnbhy"/><path class="ijy_ecc-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dice-broken"} {...others} />);
}

export default Component;
