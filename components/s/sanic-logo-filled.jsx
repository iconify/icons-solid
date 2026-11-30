import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n2dhr9aus.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n2dhr9aus"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sanic-logo-filled"} {...others} />);
}

export default Component;
