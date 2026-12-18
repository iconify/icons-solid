import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/j/j9oibyb_g.css';
import '../../css/y/y5hgedbao.css';
import '../../css/u/uaok_txdi.css';
import '../../css/y/y9yqvhb3r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="j9oibyb_g"/><path class="y5hgedbao"/><path class="uaok_txdi"/><path class="y9yqvhb3r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:notification-text"} {...others} />);
}

export default Component;
