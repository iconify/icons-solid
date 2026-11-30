import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wnfek4chh.css';
import '../../css/a/ajxywea0x.css';
import '../../css/c/cm86drlls.css';
import '../../css/n/ngzepzics.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wnfek4chh"/><path class="ajxywea0x"/><path class="cm86drlls"/><path class="ngzepzics"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:feather"} {...others} />);
}

export default Component;
