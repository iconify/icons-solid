import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/i/ihyt9rbzh.css';
import '../../css/d/d79a7rn_w.css';
import '../../css/f/fhgx8cc5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="ihyt9rbzh"/><path class="d79a7rn_w"/><path class="fhgx8cc5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu"} {...others} />);
}

export default Component;
