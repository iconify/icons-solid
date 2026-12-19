import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vsekr-91b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vsekr-91b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-circle-bold"} {...others} />);
}

export default Component;
