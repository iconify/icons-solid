import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/u/u7i1vccfd.css';
import '../../css/f/ftvrcej9r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="u7i1vccfd"/><path class="ftvrcej9r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-lock"} {...others} />);
}

export default Component;
