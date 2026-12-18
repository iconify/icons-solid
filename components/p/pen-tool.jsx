import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tivvgxvcn.css';
import '../../css/m/m5n9_1beq.css';
import '../../css/f/flmkauqib.css';
import '../../css/k/k8_8vxi_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tivvgxvcn"/><path class="m5n9_1beq"/><path class="flmkauqib"/><path class="k8_8vxi_r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pen-tool"} {...others} />);
}

export default Component;
