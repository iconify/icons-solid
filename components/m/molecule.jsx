import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q56leab8o.css';
import '../../css/r/rv-cx-bzk.css';
import '../../css/v/vhxbalbzb.css';
import '../../css/m/my3cuwbdy.css';
import '../../css/x/x45xwktsb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q56leab8o"/><path class="rv-cx-bzk"/><path class="vhxbalbzb"/><path class="my3cuwbdy"/><path class="x45xwktsb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:molecule"} {...others} />);
}

export default Component;
