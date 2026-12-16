import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/nrwcw6b5o.css';
import '../../css/a/a8nircbin.css';
import '../../css/m/mb91lackw.css';
import '../../css/a/at4511bnh.css';
import '../../css/j/jzm1zjb_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="nrwcw6b5o wm-shadow"/><path class="a8nircbin wm-shadow"/><path class="mb91lackw"/><path class="at4511bnh"/><path class="jzm1zjb_x wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:lotus"} {...others} />);
}

export default Component;
