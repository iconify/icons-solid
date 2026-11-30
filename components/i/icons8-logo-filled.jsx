import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qv-y_yb8a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qv-y_yb8a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:icons8-logo-filled"} {...others} />);
}

export default Component;
