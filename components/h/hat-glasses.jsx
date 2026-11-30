import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ldzkskbbr.css';
import '../../css/w/whl4dtb6n.css';
import '../../css/j/ji5ff9bmh.css';
import '../../css/e/ew0d9839n.css';
import '../../css/f/fy-vvxk-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ldzkskbbr"/><path class="whl4dtb6n"/><path class="ji5ff9bmh"/><path class="ew0d9839n"/><path class="fy-vvxk-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hat-glasses"} {...others} />);
}

export default Component;
