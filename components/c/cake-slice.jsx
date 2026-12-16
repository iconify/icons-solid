import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mfv67omfp.css';
import '../../css/b/b6s7xtb_g.css';
import '../../css/a/a12pv_bgy.css';
import '../../css/g/gimdq7x5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="mfv67omfp wm-k"/><path class="b6s7xtb_g wm-a"/><path class="a12pv_bgy"/><path class="gimdq7x5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:cake-slice"} {...others} />);
}

export default Component;
