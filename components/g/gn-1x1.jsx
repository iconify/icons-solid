import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/n/nzas2s0jy.css';
import '../../css/i/ijh6tz2bp.css';
import '../../css/f/fh7f98b3c.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="nv9qcacyl"><path class="nzas2s0jy"/><path class="ijh6tz2bp"/><path class="fh7f98b3c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gn-1x1"} {...others} />);
}

export default Component;
