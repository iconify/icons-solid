import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wkim3sj2z.css';
import '../../css/q/qqsfwhb6s.css';

const viewBox = {"width":443.8,"height":197.4};
const content = `<path class="wkim3sj2z"/><path class="qqsfwhb6s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:vans"} {...others} />);
}

export default Component;
