import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r-o3kcsdk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r-o3kcsdk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:laptop"} {...others} />);
}

export default Component;
