import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yqbd6x1qe.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yqbd6x1qe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-panel-left-2"} {...others} />);
}

export default Component;
