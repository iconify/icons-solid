import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wphur-10f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wphur-10f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:justify-content-space-between"} {...others} />);
}

export default Component;
