import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/c/c2tn1abso.css';
import '../../css/w/w3q4w6f5k.css';
import '../../css/n/ngv80ac6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="c2tn1abso"/><path class="w3q4w6f5k"/><path class="ngv80ac6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:strongbox-broken"} {...others} />);
}

export default Component;
