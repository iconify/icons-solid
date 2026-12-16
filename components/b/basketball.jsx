import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/w9w5qpdus.css';
import '../../css/f/fox_uetsx.css';
import '../../css/r/rbsgtzbkt.css';
import '../../css/n/nx5xk0beq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="w9w5qpdus wm-shadow"/><path class="fox_uetsx wm-shadow"/><path class="rbsgtzbkt"/><path class="nx5xk0beq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:basketball"} {...others} />);
}

export default Component;
