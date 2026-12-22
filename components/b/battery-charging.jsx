import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wna4-vwui.css';
import '../../css/u/usc5_s_3b.css';
import '../../css/n/nwurw6boe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wna4-vwui"/><path class="usc5_s_3b"/><path class="nwurw6boe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:battery-charging"} {...others} />);
}

export default Component;
