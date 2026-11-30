import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wewyptbgv.css';
import '../../css/y/ye6_nfv-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wewyptbgv"/><path class="ye6_nfv-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chef-hat"} {...others} />);
}

export default Component;
