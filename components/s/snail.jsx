import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z30-r2mbg.css';
import '../../css/z/zy-ty487v.css';
import '../../css/f/f_e5-vbxg.css';
import '../../css/j/jl2xbsjgc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z30-r2mbg"/><path class="zy-ty487v"/><path class="f_e5-vbxg"/><path class="jl2xbsjgc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:snail"} {...others} />);
}

export default Component;
