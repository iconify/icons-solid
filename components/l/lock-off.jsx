import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bm6qpbgpf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bm6qpbgpf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:lock-off"} {...others} />);
}

export default Component;
