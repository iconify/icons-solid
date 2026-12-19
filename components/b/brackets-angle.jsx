import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xwgn-0bnm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xwgn-0bnm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:brackets-angle"} {...others} />);
}

export default Component;
