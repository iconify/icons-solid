import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w74d0s6mk.css';
import '../../css/n/nchx2lred.css';
import '../../css/e/ejisfvdhu.css';
import '../../css/q/q6in70von.css';
import '../../css/x/x4al5tbox.css';
import '../../css/i/ix4zsccoi.css';
import '../../css/u/utr-b0fml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w74d0s6mk"/><path class="nchx2lred"/><path class="ejisfvdhu"/><path class="q6in70von"/><g class="x4al5tbox"><path class="ix4zsccoi"/><path class="utr-b0fml"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-twotone"} {...others} />);
}

export default Component;
