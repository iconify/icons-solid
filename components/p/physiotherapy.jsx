import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kht1u6b6m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kht1u6b6m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:physiotherapy"} {...others} />);
}

export default Component;
