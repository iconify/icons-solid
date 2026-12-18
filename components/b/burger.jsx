import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m64g8mbte.css';
import '../../css/t/t6zdfx6dy.css';
import '../../css/h/h6cva1n-h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m64g8mbte"/><path class="t6zdfx6dy"/><path class="h6cva1n-h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:burger"} {...others} />);
}

export default Component;
