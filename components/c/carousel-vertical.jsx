import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/po6uwvt5n.css';
import '../../css/x/xz5hatb8z.css';
import '../../css/a/a5wd3nb7u.css';
import '../../css/f/fidb1pjvk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="po6uwvt5n"/><path class="xz5hatb8z"/><path class="a5wd3nb7u"/><path class="fidb1pjvk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:carousel-vertical"} {...others} />);
}

export default Component;
