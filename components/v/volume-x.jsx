import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t026_dbgm.css';
import '../../css/m/mguo6369h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t026_dbgm"/><path class="mguo6369h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:volume-x"} {...others} />);
}

export default Component;
