import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wza_ru00o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wza_ru00o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pin-cluster"} {...others} />);
}

export default Component;
