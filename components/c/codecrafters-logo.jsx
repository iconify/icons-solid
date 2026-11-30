import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q4hrri1ss.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q4hrri1ss"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:codecrafters-logo"} {...others} />);
}

export default Component;
