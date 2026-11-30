import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w93ntxscc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w93ntxscc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rescript-logo-filled"} {...others} />);
}

export default Component;
