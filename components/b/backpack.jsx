import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ehbr6sb7r.css';
import '../../css/d/dnaajc_oh.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/m/mux2koqym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ehbr6sb7r"/><path class="dnaajc_oh"/><path class="c48ahdn6d"/><path class="mux2koqym"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:backpack"} {...others} />);
}

export default Component;
