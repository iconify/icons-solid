import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/auf3xdbfn.css';
import '../../css/n/nuyf1_bhr.css';
import '../../css/c/c8aq3lbmf.css';
import '../../css/p/pajm8627y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="auf3xdbfn wm-k"/><path class="nuyf1_bhr wm-k"/><circle class="c8aq3lbmf wm-k"/><circle class="pajm8627y wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:loader-pinwheel-duo"} {...others} />);
}

export default Component;
