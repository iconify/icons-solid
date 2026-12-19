import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rtlu4sbnn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rtlu4sbnn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gas-station-bold"} {...others} />);
}

export default Component;
