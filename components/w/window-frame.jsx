import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yrwv_wboc.css';
import '../../css/c/c2dgibcnu.css';
import '../../css/b/bzscj4_1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yrwv_wboc"/><path class="c2dgibcnu"/><path class="bzscj4_1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:window-frame"} {...others} />);
}

export default Component;
