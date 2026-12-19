import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rv5cq4ywi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rv5cq4ywi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-gallery-2"} {...others} />);
}

export default Component;
