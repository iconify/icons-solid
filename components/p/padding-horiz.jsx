import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gk9j_1utu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gk9j_1utu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:padding-horiz"} {...others} />);
}

export default Component;
