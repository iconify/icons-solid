import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pdxq6uqua.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pdxq6uqua"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:message-square-dot-corner"} {...others} />);
}

export default Component;
