import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b8on8pacb.css';
import '../../css/h/hs5a_7b1n.css';
import '../../css/k/k2-apbbkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b8on8pacb"/><path class="hs5a_7b1n"/><path class="k2-apbbkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hard-hat"} {...others} />);
}

export default Component;
