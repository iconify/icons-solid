import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aq6uv3rwl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="aq6uv3rwl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:certificate-2"} {...others} />);
}

export default Component;
