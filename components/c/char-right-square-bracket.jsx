import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p1teuem3m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p1teuem3m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-right-square-bracket"} {...others} />);
}

export default Component;
