import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ua3n-wbfc.css';
import '../../css/c/c__txwbsm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ua3n-wbfc"/><path class="c__txwbsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:e-reader"} {...others} />);
}

export default Component;
