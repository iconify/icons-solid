import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/seiifnbwx.css';
import '../../css/e/enkhqobha.css';
import '../../css/e/e-2dyu25m.css';
import '../../css/s/saa0bxhgk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="seiifnbwx"/><path class="enkhqobha"/><path class="e-2dyu25m"/><path class="saa0bxhgk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:credit-card-check"} {...others} />);
}

export default Component;
