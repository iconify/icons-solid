import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5y3xsbll.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y5y3xsbll"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:github-sponsors-logo"} {...others} />);
}

export default Component;
