import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/osv75gbcl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="osv75gbcl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-arrow-in-center-down"} {...others} />);
}

export default Component;
