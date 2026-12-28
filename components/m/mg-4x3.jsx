import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/o/oaw8cgonu.css';
import '../../css/h/h9w_mlbij.css';
import '../../css/z/zh84q581l.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="nv9qcacyl"><path class="oaw8cgonu"/><path class="h9w_mlbij"/><path class="zh84q581l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mg-4x3"} {...others} />);
}

export default Component;
