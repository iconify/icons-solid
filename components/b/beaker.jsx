import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bltstqccr.css';
import '../../css/x/x0tsfw-2d.css';
import '../../css/i/ii-jn2boi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bltstqccr"/><path class="x0tsfw-2d"/><path class="ii-jn2boi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:beaker"} {...others} />);
}

export default Component;
