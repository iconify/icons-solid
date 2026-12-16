import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/y9wbbccfr.css';
import '../../css/s/ss3vv2bbs.css';
import '../../css/p/pt-8w_b_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow y9wbbccfr"/><path class="ss3vv2bbs wm-shadow"/><path class="pt-8w_b_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:lasso"} {...others} />);
}

export default Component;
