import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ocvmhx1sn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ocvmhx1sn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:quatrefoil-stacked"} {...others} />);
}

export default Component;
