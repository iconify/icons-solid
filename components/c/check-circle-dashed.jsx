import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jpyc7-s4b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jpyc7-s4b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:check-circle-dashed"} {...others} />);
}

export default Component;
