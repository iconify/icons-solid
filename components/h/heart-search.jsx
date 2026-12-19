import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oeof9sb3t.css';
import '../../css/w/wibkl7bvb.css';
import '../../css/q/qwuwo3dkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oeof9sb3t"/><path class="wibkl7bvb"/><path class="qwuwo3dkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-search"} {...others} />);
}

export default Component;
