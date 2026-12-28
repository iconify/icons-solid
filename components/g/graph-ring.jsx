import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/piyh7p03w.css';
import '../../css/t/tx957v7ng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="piyh7p03w"/><path class="tx957v7ng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:graph-ring"} {...others} />);
}

export default Component;
