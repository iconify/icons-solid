import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h8olw7b1b.css';
import '../../css/v/vft0ptgll.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/x/xo2t0-a6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h8olw7b1b"/><path class="vft0ptgll"/><path class="c48ahdn6d"/><path class="xo2t0-a6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-minus"} {...others} />);
}

export default Component;
