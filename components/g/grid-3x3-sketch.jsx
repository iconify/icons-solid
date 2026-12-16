import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ik6t75xvk.css';
import '../../css/t/t0x0dqbkj.css';
import '../../css/n/n3dmfm6mi.css';
import '../../css/e/eq87rqidi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ik6t75xvk"/><path class="t0x0dqbkj wm-a"/><path class="n3dmfm6mi wm-k"/><path class="eq87rqidi wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:grid-3x3-sketch"} {...others} />);
}

export default Component;
