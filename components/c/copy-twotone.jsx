import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fhh3i9tjq.css';
import '../../css/p/peeawbhxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fhh3i9tjq"/><path class="peeawbhxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:copy-twotone"} {...others} />);
}

export default Component;
