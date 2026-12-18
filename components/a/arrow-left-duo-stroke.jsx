import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lvyfixbeb.css';
import '../../css/i/it90bzuam.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lvyfixbeb"/><path class="it90bzuam"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-left-duo-stroke"} {...others} />);
}

export default Component;
