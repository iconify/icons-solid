import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b8qbskj2g.css';
import '../../css/n/n2d2hnbmp.css';
import '../../css/b/b59cmjf7l.css';
import '../../css/g/g4lveqbwr.css';
import '../../css/x/xa7p_6b6r.css';
import '../../css/c/cg84vdbyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="b8qbskj2g wm-shadow"/><path class="n2d2hnbmp"/><path class="b59cmjf7l"/><path class="g4lveqbwr"/><path class="xa7p_6b6r"/><path class="cg84vdbyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:square-split-horizontal"} {...others} />);
}

export default Component;
