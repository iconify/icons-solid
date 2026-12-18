import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l6b8u_b-j.css';
import '../../css/r/r9h1l5bxm.css';
import '../../css/m/mdvcgkb-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l6b8u_b-j"/><path class="r9h1l5bxm"/><path class="mdvcgkb-b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rocket"} {...others} />);
}

export default Component;
