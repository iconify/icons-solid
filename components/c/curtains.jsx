import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m7r8ebbdl.css';
import '../../css/x/xtp3vwb-z.css';
import '../../css/s/smfbo9ofx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m7r8ebbdl"/><path class="xtp3vwb-z"/><path class="smfbo9ofx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:curtains"} {...others} />);
}

export default Component;
