import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hv1vzjbwi.css';
import '../../css/t/tm2gxxbwh.css';
import '../../css/p/p19gpybdw.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="hv1vzjbwi"/><path class="tm2gxxbwh"/><path class="p19gpybdw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:desktop"} {...others} />);
}

export default Component;
