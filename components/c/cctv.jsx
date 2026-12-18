import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rvoox-vmf.css';
import '../../css/k/kwtyjppis.css';
import '../../css/g/g4dv6tdfj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rvoox-vmf"/><path class="kwtyjppis"/><path class="g4dv6tdfj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cctv"} {...others} />);
}

export default Component;
