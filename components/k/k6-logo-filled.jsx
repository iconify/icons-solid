import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t3bwg_7fa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t3bwg_7fa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:k6-logo-filled"} {...others} />);
}

export default Component;
