import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/v/v837khbvi.css';
import '../../css/e/e--668byo.css';
import '../../css/l/laz6hpb4c.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="nv9qcacyl"><path class="v837khbvi"/><path class="e--668byo"/><path class="laz6hpb4c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ro-1x1"} {...others} />);
}

export default Component;
