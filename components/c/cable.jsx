import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ow-wh2ugs.css';
import '../../css/y/ytzzre59k.css';
import '../../css/n/nxadvrely.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ow-wh2ugs"/><path class="ytzzre59k"/><path class="nxadvrely"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cable"} {...others} />);
}

export default Component;
