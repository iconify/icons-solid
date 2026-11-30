import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l6j065bxe.css';
import '../../css/o/o3jq2ybll.css';
import '../../css/v/vllrqabwl.css';
import '../../css/w/w8b8jz0gd.css';
import '../../css/v/v8xli5b-s.css';
import '../../css/z/zl3pfjbxr.css';
import '../../css/a/a6lkoxiuk.css';
import '../../css/f/fmk9fwvwr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l6j065bxe"/><path class="o3jq2ybll"/><path class="vllrqabwl"/><path class="w8b8jz0gd"/><path class="v8xli5b-s"/><path class="zl3pfjbxr"/><path class="a6lkoxiuk"/><path class="fmk9fwvwr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:broccoli-duotone"} {...others} />);
}

export default Component;
