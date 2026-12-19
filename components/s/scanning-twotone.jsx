import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w74d0s6mk.css';
import '../../css/n/nchx2lred.css';
import '../../css/e/ejisfvdhu.css';
import '../../css/q/q6in70von.css';
import '../../css/v/v0kjmkbfq.css';
import '../../css/u/uko0labhg.css';
import '../../css/s/sop7gsjgf.css';
import '../../css/u/un85pd96n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w74d0s6mk"/><path class="nchx2lred"/><path class="ejisfvdhu"/><path class="q6in70von"/><path class="v0kjmkbfq"/><path class="uko0labhg"/><path class="sop7gsjgf"/><path class="un85pd96n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scanning-twotone"} {...others} />);
}

export default Component;
