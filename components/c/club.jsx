import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p7_sq5bkv.css';
import '../../css/r/ropp7jpwb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p7_sq5bkv"/><path class="ropp7jpwb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:club"} {...others} />);
}

export default Component;
