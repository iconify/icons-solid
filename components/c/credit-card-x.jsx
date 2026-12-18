import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pksn77bfh.css';
import '../../css/e/enkhqobha.css';
import '../../css/e/e-2dyu25m.css';
import '../../css/h/ha031ds1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pksn77bfh"/><path class="enkhqobha"/><path class="e-2dyu25m"/><path class="ha031ds1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:credit-card-x"} {...others} />);
}

export default Component;
