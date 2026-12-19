import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p5_vr9mjq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p5_vr9mjq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:rotate-x-ccw"} {...others} />);
}

export default Component;
