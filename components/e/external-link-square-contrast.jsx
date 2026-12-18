import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y1vbv3zde.css';
import '../../css/x/x_x6996ki.css';
import '../../css/x/x8h_nlmej.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y1vbv3zde"/><path class="x_x6996ki"/><path class="x8h_nlmej"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:external-link-square-contrast"} {...others} />);
}

export default Component;
