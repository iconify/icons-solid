import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ulp4hih9s.css';
import '../../css/w/wxjc23zef.css';
import '../../css/n/nkrnsby2v.css';
import '../../css/w/we0auwbee.css';
import '../../css/n/no60orxcr.css';
import '../../css/d/dgwn6obrr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ulp4hih9s"/><path class="wxjc23zef"/><path class="nkrnsby2v"/><path class="we0auwbee"/><path class="no60orxcr"/><path class="dgwn6obrr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ui8-bulk"} {...others} />);
}

export default Component;
