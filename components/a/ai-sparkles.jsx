import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/c/cp29prb8r.css';
import '../../css/g/gyc8b3gcd.css';
import '../../css/l/lgndc7beg.css';
import '../../css/b/bb9-j63zb.css';
import '../../css/q/qh05kjbua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="cp29prb8r"/><path class="gyc8b3gcd"/><path class="lgndc7beg"/><path class="bb9-j63zb"/><path class="qh05kjbua"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ai-sparkles"} {...others} />);
}

export default Component;
