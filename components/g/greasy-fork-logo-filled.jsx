import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/ltgus9bmx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ltgus9bmx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:greasy-fork-logo-filled"} {...others} />);
}

export default Component;
