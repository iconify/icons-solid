import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nur9po_9e.css';
import '../../css/s/sq_u8wbsb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nur9po_9e"/><path class="sq_u8wbsb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:truck-contrast"} {...others} />);
}

export default Component;
