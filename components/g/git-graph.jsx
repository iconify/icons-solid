import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/blq2_mb8m.css';
import '../../css/s/sc9v0lbtr.css';
import '../../css/k/kgruz3b5z.css';
import '../../css/z/zlgb32lga.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="blq2_mb8m"/><path class="sc9v0lbtr"/><path class="kgruz3b5z"/><path class="zlgb32lga"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-graph"} {...others} />);
}

export default Component;
