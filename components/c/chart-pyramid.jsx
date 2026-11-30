import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/igayky8mm.css';
import '../../css/h/homd8fbzl.css';
import '../../css/h/h_l0yz10z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="igayky8mm"/><path class="homd8fbzl"/><path class="h_l0yz10z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-pyramid"} {...others} />);
}

export default Component;
