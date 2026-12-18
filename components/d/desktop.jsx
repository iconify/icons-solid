import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ozi966b8x.css';
import '../../css/w/weddopsmh.css';
import '../../css/x/xtfbkkbsq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ozi966b8x"/><path class="weddopsmh"/><path class="xtfbkkbsq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:desktop"} {...others} />);
}

export default Component;
