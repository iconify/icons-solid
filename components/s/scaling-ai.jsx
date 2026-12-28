import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dwiv9abrc.css';
import '../../css/p/pagr0ibhp.css';
import '../../css/u/une7tebir.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dwiv9abrc"/><path class="pagr0ibhp"/><path class="une7tebir"/><path class="jpu8wybpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scaling-ai"} {...others} />);
}

export default Component;
