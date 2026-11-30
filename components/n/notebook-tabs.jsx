import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tho3qmv7w.css';
import '../../css/m/m1hjpnbmu.css';
import '../../css/h/hg3g36d6p.css';
import '../../css/f/frgl2of1h.css';
import '../../css/f/fi9a_0ciw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tho3qmv7w"/><path class="m1hjpnbmu"/><path class="hg3g36d6p"/><path class="frgl2of1h"/><path class="fi9a_0ciw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:notebook-tabs"} {...others} />);
}

export default Component;
