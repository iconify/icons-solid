import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/gj1hex0jf.css';
import '../../css/g/goyhbhboa.css';
import '../../css/c/c2lv61b_i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="gj1hex0jf"/><path class="goyhbhboa"/><path class="c2lv61b_i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:home-2"} {...others} />);
}

export default Component;
