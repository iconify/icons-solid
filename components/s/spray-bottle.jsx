import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fbk2lkvkr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fbk2lkvkr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spray-bottle"} {...others} />);
}

export default Component;
