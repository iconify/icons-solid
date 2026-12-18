import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zgznnvbya.css';
import '../../css/o/oa3d0pjfr.css';
import '../../css/e/eyf-g8ptw.css';
import '../../css/g/g9bo8vb4c.css';
import '../../css/y/y09k__kar.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zgznnvbya"/><path class="oa3d0pjfr"/><path class="eyf-g8ptw"/><path class="g9bo8vb4c"/><path class="y09k__kar"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-rain-heavy"} {...others} />);
}

export default Component;
