import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/t/thplzf0_k.css';
import '../../css/w/ww-0l3b9z.css';
import '../../css/d/dfm9btwnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="thplzf0_k"/><path class="ww-0l3b9z"/><path class="dfm9btwnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-sliders"} {...others} />);
}

export default Component;
