import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nulh1-1kk.css';
import '../../css/c/czc1csboh.css';
import '../../css/z/zmfk36bje.css';
import '../../css/s/sfemc94nz.css';
import '../../css/l/lpuo5bg9j.css';
import '../../css/y/y8wwqccqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nulh1-1kk"/><path class="czc1csboh"/><path class="zmfk36bje"/><path class="sfemc94nz"/><path class="lpuo5bg9j"/><path class="y8wwqccqf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-boxplot"} {...others} />);
}

export default Component;
