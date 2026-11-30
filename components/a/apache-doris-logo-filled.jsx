import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ek6j4abjl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ek6j4abjl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:apache-doris-logo-filled"} {...others} />);
}

export default Component;
