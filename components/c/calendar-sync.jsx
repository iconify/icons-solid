import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wjcub-oip.css';
import '../../css/r/refjsebmw.css';
import '../../css/i/i53dj-b5l.css';
import '../../css/w/wbsf-qyqx.css';
import '../../css/r/r-gaz_mmo.css';
import '../../css/y/y050iobhh.css';
import '../../css/n/nj7revbso.css';
import '../../css/c/cbin3fbju.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wjcub-oip"/><path class="refjsebmw"/><path class="i53dj-b5l"/><path class="wbsf-qyqx"/><path class="r-gaz_mmo"/><path class="y050iobhh"/><path class="nj7revbso"/><path class="cbin3fbju"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:calendar-sync"} {...others} />);
}

export default Component;
