import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yl6o83_mn.css';
import '../../css/h/h9o44-k2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="yl6o83_mn"/><path class="h9o44-k2y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:check-square"} {...others} />);
}

export default Component;
