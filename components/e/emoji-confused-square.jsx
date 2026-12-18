import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/fys-v5buj.css';
import '../../css/u/uetwkzbkc.css';
import '../../css/n/n0fhg8bgh.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="fys-v5buj"/><path class="uetwkzbkc"/><path class="n0fhg8bgh"/><path class="yl6o83_mn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-confused-square"} {...others} />);
}

export default Component;
