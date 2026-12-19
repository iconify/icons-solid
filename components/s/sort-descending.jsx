import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ysa3x0bjm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ysa3x0bjm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:sort-descending"} {...others} />);
}

export default Component;
