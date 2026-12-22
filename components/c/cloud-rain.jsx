import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f9s0etbdg.css';
import '../../css/r/rvvflkghy.css';
import '../../css/m/mdi1rt8bm.css';
import '../../css/l/l_2oj7sph.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f9s0etbdg"/><path class="rvvflkghy"/><path class="mdi1rt8bm"/><path class="l_2oj7sph"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-rain"} {...others} />);
}

export default Component;
