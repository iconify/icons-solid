import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cwu7jbbiq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cwu7jbbiq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:arrow-corner-u-down-right"} {...others} />);
}

export default Component;
