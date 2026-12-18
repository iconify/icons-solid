import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ucsuadk4m.css';
import '../../css/t/tnrvpm1up.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ucsuadk4m"/><path class="tnrvpm1up"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:underline"} {...others} />);
}

export default Component;
