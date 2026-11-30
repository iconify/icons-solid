import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ah9s1bcom.css';
import '../../css/t/tnrvpm1up.css';
import '../../css/m/mr2plubll.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ah9s1bcom"/><path class="tnrvpm1up"/><path class="mr2plubll"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-vertical"} {...others} />);
}

export default Component;
