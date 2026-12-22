import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/f6l2tobug.css';
import '../../css/x/xp8e0qb8p.css';
import '../../css/c/cptitki0n.css';
import '../../css/i/i1fl6zbuc.css';
import '../../css/r/rjy-o8bvi.css';
import '../../css/m/mf6sl4y4n.css';
import '../../css/g/g_tmxybww.css';
import '../../css/q/q00gfpb6t.css';
import '../../css/a/a_yq--b7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="f6l2tobug"/><path class="xp8e0qb8p"/><path class="cptitki0n"/><path class="i1fl6zbuc"/><path class="rjy-o8bvi"/><path class="mf6sl4y4n"/><path class="g_tmxybww"/><path class="q00gfpb6t"/><path class="a_yq--b7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-cog"} {...others} />);
}

export default Component;
