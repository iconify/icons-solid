import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jiw1qcc-b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jiw1qcc-b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:signature-plus"} {...others} />);
}

export default Component;
