import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/btzxpjbol.css';
import '../../css/h/hvo40shqf.css';
import '../../css/p/pq58c52kb.css';
import '../../css/p/piux67b6y.css';
import '../../css/q/qjfr2-nss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="btzxpjbol wm-shadow"/><path class="hvo40shqf wm-shadow"/><path class="pq58c52kb"/><path class="piux67b6y"/><path class="qjfr2-nss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:hand-sanitizer"} {...others} />);
}

export default Component;
