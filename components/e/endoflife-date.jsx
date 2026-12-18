import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nm-sxnb1h.css';
import '../../css/r/rlprbn65w.css';
import '../../css/z/zws2ybbus.css';
import '../../css/a/a7_2_ccsx.css';
import '../../css/m/mksls7o0y.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="nm-sxnb1h"/><path class="rlprbn65w"/><path class="zws2ybbus"/><path class="a7_2_ccsx"/><path class="mksls7o0y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:endoflife-date"} {...others} />);
}

export default Component;
