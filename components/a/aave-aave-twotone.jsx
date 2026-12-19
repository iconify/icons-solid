import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/o/o8036_beh.css';
import '../../css/c/cgo5e-bwh.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><g class="q6jngzbaq"><path class="o8036_beh"/><path class="cgo5e-bwh"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:aave-aave-twotone"} {...others} />);
}

export default Component;
