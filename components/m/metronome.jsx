import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/axmhn_0xx.css';
import '../../css/i/ihodi6byh.css';
import '../../css/r/rfuiq0bgv.css';
import '../../css/e/els86gbao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="axmhn_0xx"/><path class="ihodi6byh"/><path class="rfuiq0bgv"/><path class="els86gbao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:metronome"} {...others} />);
}

export default Component;
