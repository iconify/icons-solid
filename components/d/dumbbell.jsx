import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xi3u7rb_p.css';
import '../../css/h/hkbw1lflf.css';
import '../../css/t/tgf_g-brv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xi3u7rb_p"/><path class="hkbw1lflf"/><path class="tgf_g-brv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dumbbell"} {...others} />);
}

export default Component;
