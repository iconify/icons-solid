import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pmzf2sbym.css';
import '../../css/v/vgh2z-git.css';
import '../../css/u/uux1-pbap.css';
import '../../css/m/mxp-i9-4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pmzf2sbym"/><path class="vgh2z-git"/><path class="uux1-pbap"/><path class="mxp-i9-4e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bird"} {...others} />);
}

export default Component;
