import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ku-c55bxu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ku-c55bxu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:collapse-arrows-diagonal-flip"} {...others} />);
}

export default Component;
