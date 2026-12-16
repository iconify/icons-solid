import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/ayqjo3syz.css';
import '../../css/z/znyv6fbnw.css';
import '../../css/o/omfp88c7l.css';
import '../../css/x/xoqw7qbzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ayqjo3syz"/><path class="wm-shine znyv6fbnw"/><path class="omfp88c7l wm-k"/><path class="wm-a xoqw7qbzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bee"} {...others} />);
}

export default Component;
