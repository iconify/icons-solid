import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ojxtg4rze.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ojxtg4rze"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:cloud-snow-heavy"} {...others} />);
}

export default Component;
