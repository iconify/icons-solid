import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iemr8d0jx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iemr8d0jx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sass-logo-filled"} {...others} />);
}

export default Component;
