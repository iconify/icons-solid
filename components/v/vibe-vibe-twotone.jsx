import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/n/n-77h4j4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/e/eqm-j3bys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="n-77h4j4r"/><path class="ey-iqibqg"/><path class="eqm-j3bys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vibe-vibe-twotone"} {...others} />);
}

export default Component;
