import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hch3_eblv.css';
import '../../css/q/qugy8nbui.css';
import '../../css/o/ogxh3abun.css';
import '../../css/u/uaiei0bxz.css';
import '../../css/t/t3nuwcbcd.css';
import '../../css/e/e2am_nbrb.css';
import '../../css/x/xg6n_mbhb.css';
import '../../css/a/au8aabc1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="hch3_eblv"/><path class="qugy8nbui"/><path class="ogxh3abun"/><path class="uaiei0bxz wm-shine"/><path class="t3nuwcbcd wm-k"/><path class="e2am_nbrb wm-a"/><path class="xg6n_mbhb"/><path class="au8aabc1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:tram-front"} {...others} />);
}

export default Component;
