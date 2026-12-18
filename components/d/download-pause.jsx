import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uoi7w6vhp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uoi7w6vhp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:download-pause"} {...others} />);
}

export default Component;
