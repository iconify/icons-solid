import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qtvc0sbdu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qtvc0sbdu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bluetooth-search"} {...others} />);
}

export default Component;
