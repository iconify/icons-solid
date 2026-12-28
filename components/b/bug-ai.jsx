import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xx9fnlbbz.css';
import '../../css/n/nhmoz-brr.css';
import '../../css/u/u04qutbto.css';
import '../../css/q/qpm55oe7v.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xx9fnlbbz"/><path class="nhmoz-brr"/><path class="u04qutbto"/><path class="qpm55oe7v"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bug-ai"} {...others} />);
}

export default Component;
