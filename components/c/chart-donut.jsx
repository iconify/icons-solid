import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pd9an3sgv.css';
import '../../css/b/b0dk7kbij.css';
import '../../css/d/d0m78ub6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pd9an3sgv"/><path class="b0dk7kbij"/><path class="d0m78ub6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-donut"} {...others} />);
}

export default Component;
