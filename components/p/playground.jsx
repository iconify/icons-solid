import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/t6zzb_b-j.css';
import '../../css/p/p9exsybfb.css';
import '../../css/m/m3nhy7y0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="t6zzb_b-j wm-shadow"/><path class="p9exsybfb wm-shadow"/><path class="m3nhy7y0m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:playground"} {...others} />);
}

export default Component;
