import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uf2xhvb4d.css';
import '../../css/u/u0mzy_qtt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uf2xhvb4d"/><path class="u0mzy_qtt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:heading-6"} {...others} />);
}

export default Component;
