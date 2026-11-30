import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zru7fxb3x.css';
import '../../css/l/lcn_pt72x.css';
import '../../css/d/dhxutmu3e.css';
import '../../css/k/k4etqi1bo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zru7fxb3x"/><path class="lcn_pt72x"/><path class="dhxutmu3e"/><path class="k4etqi1bo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:smoke-detector"} {...others} />);
}

export default Component;
