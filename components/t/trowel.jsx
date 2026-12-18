import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w-864fc1l.css';
import '../../css/x/xt4g6dshg.css';
import '../../css/t/tf61l_dni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w-864fc1l"/><path class="xt4g6dshg"/><path class="tf61l_dni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trowel"} {...others} />);
}

export default Component;
