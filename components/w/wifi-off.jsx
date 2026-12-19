import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n0d-8bc5v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n0d-8bc5v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:wifi-off"} {...others} />);
}

export default Component;
