import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qkb6vjb1b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qkb6vjb1b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:recycle-circle-ccw"} {...others} />);
}

export default Component;
