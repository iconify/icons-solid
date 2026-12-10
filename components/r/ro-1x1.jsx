import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/x/x7e0t8bro.css';
import '../../css/i/ijh6tz2bp.css';
import '../../css/l/laz6hpb4c.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="nv9qcacyl"><path class="x7e0t8bro"/><path class="ijh6tz2bp"/><path class="laz6hpb4c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ro-1x1"} {...others} />);
}

export default Component;
