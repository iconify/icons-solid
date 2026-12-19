import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zih2av5pb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zih2av5pb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:coin-diagonal"} {...others} />);
}

export default Component;
