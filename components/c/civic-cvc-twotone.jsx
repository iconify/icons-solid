import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/x/xve9c1b1t.css';
import '../../css/r/rgv5hobrd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="xve9c1b1t"/><path class="rgv5hobrd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:civic-cvc-twotone"} {...others} />);
}

export default Component;
