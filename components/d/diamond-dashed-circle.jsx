import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tpnt84ecp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tpnt84ecp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:diamond-dashed-circle"} {...others} />);
}

export default Component;
