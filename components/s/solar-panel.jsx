import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ir_z3xbfu.css';
import '../../css/j/jmij-cb6i.css';
import '../../css/i/iwmm9nb0b.css';
import '../../css/h/h4_5m-q6d.css';
import '../../css/e/e9g8fgbfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ir_z3xbfu"/><path class="jmij-cb6i"/><path class="iwmm9nb0b"/><path class="h4_5m-q6d"/><path class="e9g8fgbfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:solar-panel"} {...others} />);
}

export default Component;
