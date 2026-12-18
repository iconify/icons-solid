import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fdd7q9_qb.css';
import '../../css/n/nj5_1jday.css';
import '../../css/n/nrqhey-8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fdd7q9_qb"/><path class="nj5_1jday"/><path class="nrqhey-8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:location-pin-off"} {...others} />);
}

export default Component;
