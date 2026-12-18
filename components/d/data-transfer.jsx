import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xuj4s9hhz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xuj4s9hhz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:data-transfer"} {...others} />);
}

export default Component;
