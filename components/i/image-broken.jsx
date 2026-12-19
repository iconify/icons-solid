import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgwzqhbmz.css';
import '../../css/u/u6b7jfb6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zgwzqhbmz"/><path class="u6b7jfb6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:image-broken"} {...others} />);
}

export default Component;
