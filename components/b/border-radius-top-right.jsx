import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zid_c0b3q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zid_c0b3q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:border-radius-top-right"} {...others} />);
}

export default Component;
