import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n27-gfrij.css';
import '../../css/t/tla0wcbxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n27-gfrij"/><path class="tla0wcbxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:stretch-horizontal"} {...others} />);
}

export default Component;
