import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5o1-i1qd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y5o1-i1qd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:corner-down-left"} {...others} />);
}

export default Component;
