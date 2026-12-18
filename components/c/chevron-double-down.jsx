import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iptc9_bmn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iptc9_bmn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chevron-double-down"} {...others} />);
}

export default Component;
