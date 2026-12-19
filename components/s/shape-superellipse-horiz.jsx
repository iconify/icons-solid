import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tkyvmt_go.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tkyvmt_go"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shape-superellipse-horiz"} {...others} />);
}

export default Component;
