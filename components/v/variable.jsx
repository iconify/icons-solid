import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/coh70n0bg.css';
import '../../css/d/d3ahokbet.css';
import '../../css/p/p26xmlbjp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="coh70n0bg"/><path class="d3ahokbet"/><path class="p26xmlbjp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:variable"} {...others} />);
}

export default Component;
