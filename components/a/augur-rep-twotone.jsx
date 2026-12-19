import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/b/b4rg-ibgh.css';
import '../../css/k/kybv9vbkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="ey-iqibqg"/><path class="b4rg-ibgh"/><path class="kybv9vbkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:augur-rep-twotone"} {...others} />);
}

export default Component;
