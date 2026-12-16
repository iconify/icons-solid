import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/z6y19e7xv.css';
import '../../css/r/rosaw-hdg.css';
import '../../css/l/lrqq_i0lz.css';
import '../../css/i/ipr6hnbpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="z6y19e7xv"/><path class="rosaw-hdg wm-a"/><path class="lrqq_i0lz wm-k"/><path class="ipr6hnbpt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-metal-sketch"} {...others} />);
}

export default Component;
