import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/v/vf6begccg.css';
import '../../css/m/ms63jubmt.css';
import '../../css/z/z0ru7bc-f.css';
import '../../css/d/d5n2djbfv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="vf6begccg"/><path class="ms63jubmt"/><path class="z0ru7bc-f"/><path class="d5n2djbfv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bill-twotone"} {...others} />);
}

export default Component;
