import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lq_yj9whk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lq_yj9whk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:search-exclamation-mark"} {...others} />);
}

export default Component;
