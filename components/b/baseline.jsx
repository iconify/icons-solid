import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r1hithi_h.css';
import '../../css/t/t2j_rwbxv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r1hithi_h"/><path class="t2j_rwbxv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:baseline"} {...others} />);
}

export default Component;
