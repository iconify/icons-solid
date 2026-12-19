import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i3qigib_v.css';
import '../../css/w/wozi7r_gg.css';
import '../../css/e/e2pbidcgc.css';
import '../../css/s/sv364bb-z.css';
import '../../css/g/glwwmsgdz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i3qigib_v"/><path class="wozi7r_gg"/><path class="e2pbidcgc"/><path class="sv364bb-z"/><path class="glwwmsgdz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:computing-outline"} {...others} />);
}

export default Component;
