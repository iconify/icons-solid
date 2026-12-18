import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/x67vfhbls.css';
import '../../css/r/rle70ub4k.css';
import '../../css/d/dnq-iqi8n.css';
import '../../css/a/ahqzbebxn.css';
import '../../css/z/zfmhkbh7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="x67vfhbls"/><path class="rle70ub4k"/><path class="dnq-iqi8n"/><path class="ahqzbebxn"/><path class="zfmhkbh7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:briefcase"} {...others} />);
}

export default Component;
