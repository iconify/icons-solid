import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/dqlvt6zce.css';
import '../../css/m/mzlfdektu.css';
import '../../css/q/qy840ccgp.css';
import '../../css/a/act_wsbzn.css';
import '../../css/f/fuql-mbfg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="dqlvt6zce wm-shadow"/><path class="mzlfdektu"/><path class="qy840ccgp"/><path class="act_wsbzn"/><path class="fuql-mbfg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:shoe"} {...others} />);
}

export default Component;
