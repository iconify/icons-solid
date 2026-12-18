import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/umaskyb3n.css';
import '../../css/e/evxlt5b3y.css';
import '../../css/v/vzb_o2_mk.css';
import '../../css/i/igv8023pc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="umaskyb3n"/><path class="evxlt5b3y"/><path class="vzb_o2_mk"/><path class="igv8023pc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:earbuds"} {...others} />);
}

export default Component;
