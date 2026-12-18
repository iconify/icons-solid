import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mtwh9t4ll.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mtwh9t4ll"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:infinity"} {...others} />);
}

export default Component;
