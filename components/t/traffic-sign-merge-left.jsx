import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lx8-iv8po.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lx8-iv8po"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:traffic-sign-merge-left"} {...others} />);
}

export default Component;
