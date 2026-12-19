import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/auzt-2bkq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="auzt-2bkq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:axis-3d-xy"} {...others} />);
}

export default Component;
