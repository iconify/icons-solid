import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/losl-yb_n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="losl-yb_n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:language-chinese"} {...others} />);
}

export default Component;
