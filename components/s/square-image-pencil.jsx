import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j4-6w-p7y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j4-6w-p7y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-image-pencil"} {...others} />);
}

export default Component;
