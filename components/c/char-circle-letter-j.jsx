import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wn-uv-f6w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wn-uv-f6w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-circle-letter-j"} {...others} />);
}

export default Component;
