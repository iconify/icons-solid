import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mgzcxxn6s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mgzcxxn6s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:answer-logo-filled"} {...others} />);
}

export default Component;
