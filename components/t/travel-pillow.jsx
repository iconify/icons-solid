import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/miws7v8zr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="miws7v8zr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:travel-pillow"} {...others} />);
}

export default Component;
