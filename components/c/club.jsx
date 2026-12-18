import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jiqihx41d.css';
import '../../css/t/t962p-btk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jiqihx41d"/><path class="t962p-btk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:club"} {...others} />);
}

export default Component;
