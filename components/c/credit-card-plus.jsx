import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/idpbd7_9k.css';
import '../../css/e/enkhqobha.css';
import '../../css/e/e-2dyu25m.css';
import '../../css/m/mvd0ddb6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="idpbd7_9k"/><path class="enkhqobha"/><path class="e-2dyu25m"/><path class="mvd0ddb6b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:credit-card-plus"} {...others} />);
}

export default Component;
