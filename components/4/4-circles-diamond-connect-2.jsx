import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l3ov25bdw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l3ov25bdw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:4-circles-diamond-connect-2"} {...others} />);
}

export default Component;
