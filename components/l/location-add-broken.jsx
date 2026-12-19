import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/l__ffqbyv.css';
import '../../css/c/c1hx6wb2h.css';
import '../../css/i/i2wz9nbby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="l__ffqbyv"/><path class="c1hx6wb2h"/><path class="i2wz9nbby"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-add-broken"} {...others} />);
}

export default Component;
