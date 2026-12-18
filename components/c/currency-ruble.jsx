import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gc96wlq-z.css';
import '../../css/l/l4wr17bmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gc96wlq-z"/><path class="l4wr17bmg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:currency-ruble"} {...others} />);
}

export default Component;
