import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nd_-iq39z.css';
import '../../css/j/jl8fr_jgr.css';
import '../../css/y/yz-2gxbli.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nd_-iq39z"/><path class="jl8fr_jgr"/><path class="yz-2gxbli"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:search-slash"} {...others} />);
}

export default Component;
