import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/csg9brbyt.css';
import '../../css/x/xzogvl5at.css';
import '../../css/p/pxt1libdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="csg9brbyt"/><path class="xzogvl5at"/><path class="pxt1libdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:tv-minimal"} {...others} />);
}

export default Component;
