import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pg2vahfrt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pg2vahfrt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:expand-chevrons-lines-horiz"} {...others} />);
}

export default Component;
