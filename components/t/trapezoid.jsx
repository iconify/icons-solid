import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lo6o1u9ru.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lo6o1u9ru"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trapezoid"} {...others} />);
}

export default Component;
