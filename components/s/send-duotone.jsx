import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/ydhbmbcgi.css';
import '../../css/y/y20wihifn.css';
import '../../css/f/fa1sz65eg.css';
import '../../css/d/d1lrkmlqi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ydhbmbcgi"/><path class="y20wihifn"/></g><path class="fa1sz65eg"/><path class="d1lrkmlqi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-duotone"} {...others} />);
}

export default Component;
