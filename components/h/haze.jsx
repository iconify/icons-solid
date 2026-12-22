import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/nxiszxbmd.css';
import '../../css/j/j07048rdy.css';
import '../../css/c/clrfxtbmn.css';
import '../../css/p/poa6l_bsa.css';
import '../../css/w/wv77_yb7d.css';
import '../../css/x/xfgwaksuh.css';
import '../../css/g/gsdma5oyx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="nxiszxbmd"/><path class="j07048rdy"/><path class="clrfxtbmn"/><path class="poa6l_bsa"/><path class="wv77_yb7d"/><path class="xfgwaksuh"/><path class="gsdma5oyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:haze"} {...others} />);
}

export default Component;
