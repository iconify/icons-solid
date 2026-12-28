import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/i/ijhoqn6ym.css';
import '../../css/s/sxobs6bdu.css';
import '../../css/a/aauup63qg.css';
import '../../css/j/jxl-i-bhk.css';
import '../../css/s/soog0xbaa.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG57pcRd7w" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ijhoqn6ym"/></mask></defs><g mask="url(#SVG57pcRd7w)"><path class="sxobs6bdu"/></g><g mask="url(#SVG57pcRd7w)"><path class="aauup63qg"/></g><path class="jxl-i-bhk"/><path class="soog0xbaa"/><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scissors-ai"} {...others} />);
}

export default Component;
