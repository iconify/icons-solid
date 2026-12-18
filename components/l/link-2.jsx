import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/evrd4nb1n.css';
import '../../css/d/dae-ibvbk.css';
import '../../css/p/pj_vk7klz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="evrd4nb1n"/><path class="dae-ibvbk"/><path class="pj_vk7klz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:link-2"} {...others} />);
}

export default Component;
