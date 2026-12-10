import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/w/wcvjjkbdh.css';
import '../../css/q/qxelt57dk.css';
import '../../css/j/jqlo8r4sl.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="nv9qcacyl"><path class="wcvjjkbdh"/><path class="qxelt57dk"/><path class="jqlo8r4sl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gn-4x3"} {...others} />);
}

export default Component;
