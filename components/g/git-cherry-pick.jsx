import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/f2ewwv0jl.css';
import '../../css/n/nhx0lvnoc.css';
import '../../css/j/jyarlbcbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="f2ewwv0jl wm-k"/><path class="nhx0lvnoc wm-a"/><path class="jyarlbcbg wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:git-cherry-pick"} {...others} />);
}

export default Component;
