import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lxy-8yz_m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lxy-8yz_m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:recycle-square-to-square-2"} {...others} />);
}

export default Component;
