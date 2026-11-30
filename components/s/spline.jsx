import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/otg-rrbgx.css';
import '../../css/q/qflnn2bdr.css';
import '../../css/i/iga93-b3s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="otg-rrbgx"/><path class="qflnn2bdr"/><path class="iga93-b3s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:spline"} {...others} />);
}

export default Component;
