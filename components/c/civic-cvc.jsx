import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/l/lj4rglcgh.css';
import '../../css/a/arc45mb2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="lj4rglcgh"/><path class="arc45mb2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:civic-cvc"} {...others} />);
}

export default Component;
