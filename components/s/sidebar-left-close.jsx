import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zcot8hvcz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zcot8hvcz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:sidebar-left-close"} {...others} />);
}

export default Component;
