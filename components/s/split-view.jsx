import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s5vmwfbxr.css';
import '../../css/u/ujlbwttzc.css';
import '../../css/w/wzoia4bzc.css';
import '../../css/w/wy07cs7eg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s5vmwfbxr"/><path class="ujlbwttzc"/><path class="wzoia4bzc"/><path class="wy07cs7eg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:split-view"} {...others} />);
}

export default Component;
