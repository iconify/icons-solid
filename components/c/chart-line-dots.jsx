import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xc-pvggcc.css';
import '../../css/v/v368m6b0m.css';
import '../../css/e/e5c2rzbti.css';
import '../../css/f/f21j5xjam.css';
import '../../css/c/cfsql4baj.css';
import '../../css/c/ccvjmnihu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xc-pvggcc"/><path class="v368m6b0m"/><path class="e5c2rzbti"/><path class="f21j5xjam"/><path class="cfsql4baj"/><path class="ccvjmnihu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-line-dots"} {...others} />);
}

export default Component;
