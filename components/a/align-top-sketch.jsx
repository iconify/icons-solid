import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/soakkhhiz.css';
import '../../css/p/ph23azb1p.css';
import '../../css/s/sgk94fr4r.css';
import '../../css/u/u8zwk5bze.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="soakkhhiz"/><path class="ph23azb1p wm-k"/><path class="sgk94fr4r wm-k"/><path class="u8zwk5bze wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:align-top-sketch"} {...others} />);
}

export default Component;
