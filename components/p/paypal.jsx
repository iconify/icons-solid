import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/v/vpw-ljblk.css';
import '../../css/o/ou5vh65bl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="vpw-ljblk"/><path class="ou5vh65bl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:paypal"} {...others} />);
}

export default Component;
