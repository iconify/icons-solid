import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d6z3q3bcq.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ahsyftbsq.css';
import '../../css/u/u5rraebdk.css';
import '../../css/b/b2pk7gpkg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d6z3q3bcq secondary"/><g class="dt0cm9dhy primary"><path class="ahsyftbsq"/><path class="u5rraebdk"/><path class="b2pk7gpkg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:midjourney-duo"} {...others} />);
}

export default Component;
