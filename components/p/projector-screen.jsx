import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zru7fxb3x.css';
import '../../css/t/t1vp70k8j.css';
import '../../css/t/tclky2f4m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zru7fxb3x"/><path class="t1vp70k8j"/><path class="tclky2f4m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:projector-screen"} {...others} />);
}

export default Component;
