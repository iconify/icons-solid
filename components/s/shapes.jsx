import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/q8yme8c2w.css';
import '../../css/g/gcd5-qxvl.css';
import '../../css/t/tkto-6bxc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="q8yme8c2w"/><path class="gcd5-qxvl"/><path class="tkto-6bxc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:shapes"} {...others} />);
}

export default Component;
