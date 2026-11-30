import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pzvx2lqad.css';
import '../../css/w/wlr-a6bzt.css';
import '../../css/i/i96_nunpv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pzvx2lqad"/><path class="wlr-a6bzt"/><path class="i96_nunpv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mic"} {...others} />);
}

export default Component;
