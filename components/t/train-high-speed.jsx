import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hto30ybvb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hto30ybvb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:train-high-speed"} {...others} />);
}

export default Component;
