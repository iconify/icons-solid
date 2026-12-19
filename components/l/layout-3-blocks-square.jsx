import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lcvh2bcoh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lcvh2bcoh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-3-blocks-square"} {...others} />);
}

export default Component;
