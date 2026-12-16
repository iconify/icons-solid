import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x2zw6vy5u.css';
import '../../css/h/h8d7o2bdt.css';
import '../../css/p/p-rztstjz.css';
import '../../css/j/jpwbj7bkq.css';
import '../../css/w/w9xrz5bdh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k x2zw6vy5u"/><path class="h8d7o2bdt wm-a"/><path class="p-rztstjz wm-shadow"/><path class="jpwbj7bkq wm-k"/><path class="w9xrz5bdh wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cake-slice-engrave"} {...others} />);
}

export default Component;
