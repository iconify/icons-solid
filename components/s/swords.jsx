import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/glixzbcbu.css';
import '../../css/x/x3zzpfbng.css';
import '../../css/s/skylp7brq.css';
import '../../css/o/o9krk31iu.css';
import '../../css/s/scp6prbnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="glixzbcbu wm-shadow"/><path class="wm-shadow x3zzpfbng"/><path class="skylp7brq"/><path class="o9krk31iu"/><path class="scp6prbnk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:swords"} {...others} />);
}

export default Component;
