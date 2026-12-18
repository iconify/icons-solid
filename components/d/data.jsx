import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/p/p8cff8bot.css';
import '../../css/o/o2uowj1hk.css';
import '../../css/a/a5fimw0am.css';
import '../../css/m/m0cnpf0yn.css';
import '../../css/b/bc-d-3bhc.css';
import '../../css/p/p3yf94b3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="p8cff8bot"/><path class="o2uowj1hk"/><path class="a5fimw0am"/><path class="m0cnpf0yn"/><path class="bc-d-3bhc"/><path class="p3yf94b3u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:data"} {...others} />);
}

export default Component;
