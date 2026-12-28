import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qadtn0fyb.css';
import '../../css/m/m0ilp4_pn.css';
import '../../css/v/vbx0_-tnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qadtn0fyb"/><path class="m0ilp4_pn"/><path class="vbx0_-tnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cpu"} {...others} />);
}

export default Component;
