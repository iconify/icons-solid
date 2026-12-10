import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/t/tz3q-tbom.css';
import '../../css/f/fi_400cvl.css';
import '../../css/v/vu4_td0kh.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="nv9qcacyl"><path class="tz3q-tbom"/><path class="fi_400cvl"/><path class="vu4_td0kh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:co-4x3"} {...others} />);
}

export default Component;
