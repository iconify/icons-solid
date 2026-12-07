import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wqe9s_ntf.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="wqe9s_ntf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:pixel-unicycle"} {...others} />);
}

export default Component;
