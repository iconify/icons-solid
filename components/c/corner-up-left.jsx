import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y69hdy9km.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y69hdy9km"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:corner-up-left"} {...others} />);
}

export default Component;
