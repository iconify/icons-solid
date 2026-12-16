import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jbbykrbof.css';
import '../../css/v/vv2v32hsj.css';
import '../../css/a/ajzdygm-k.css';
import '../../css/t/t0wfmvbnz.css';
import '../../css/f/fr3jjz8ev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><circle class="jbbykrbof wm-k"/><path class="vv2v32hsj wm-k"/><path class="ajzdygm-k wm-deco"/><circle class="t0wfmvbnz wm-k"/><path class="fr3jjz8ev wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:person-dancing-duo"} {...others} />);
}

export default Component;
