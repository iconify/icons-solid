import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yl6o83_mn.css';
import '../../css/y/y4yz2rble.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="yl6o83_mn"/><path class="y4yz2rble"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ai-sparkle-square-2"} {...others} />);
}

export default Component;
