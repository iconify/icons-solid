import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wjuv5nbkc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wjuv5nbkc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:forward-10s"} {...others} />);
}

export default Component;
