import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l9n05hbpw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l9n05hbpw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:task-logo-filled"} {...others} />);
}

export default Component;
