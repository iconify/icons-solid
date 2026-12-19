import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mec3ozc4h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mec3ozc4h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:proof-of-delivery"} {...others} />);
}

export default Component;
