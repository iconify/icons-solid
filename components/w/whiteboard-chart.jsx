import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gc0wqvbpj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gc0wqvbpj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:whiteboard-chart"} {...others} />);
}

export default Component;
