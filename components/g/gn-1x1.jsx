import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/i/i4xydol5b.css';
import '../../css/e/e--668byo.css';
import '../../css/f/fh7f98b3c.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="nv9qcacyl"><path class="i4xydol5b"/><path class="e--668byo"/><path class="fh7f98b3c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gn-1x1"} {...others} />);
}

export default Component;
