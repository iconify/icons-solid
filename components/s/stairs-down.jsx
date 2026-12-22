import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xfl_bbbvw.css';
import '../../css/r/r10tfd63g.css';
import '../../css/e/e8k-3l3xw.css';
import '../../css/o/oceju4b_d.css';
import '../../css/h/h-m04yqma.css';
import '../../css/k/k9b-dabxp.css';
import '../../css/w/wzcql3y7q.css';
import '../../css/f/fbvip3b3s.css';
import '../../css/u/uha1omywe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="xfl_bbbvw"/><path class="r10tfd63g"/><path class="e8k-3l3xw"/><path class="oceju4b_d"/><path class="h-m04yqma"/><path class="k9b-dabxp"/><path class="wzcql3y7q"/><path class="fbvip3b3s"/><path class="uha1omywe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:stairs-down"} {...others} />);
}

export default Component;
