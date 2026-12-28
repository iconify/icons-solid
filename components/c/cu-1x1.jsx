import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/etn7ebc7j.css';
import '../../css/k/kxdazcbii.css';
import '../../css/w/wvbjrgyyo.css';
import '../../css/z/zlgt8wbrn.css';
import '../../css/x/x9wf25b8r.css';
import '../../css/p/pepb1olke.css';
import '../../css/s/scl0ygb-n.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="etn7ebc7j"/><path class="kxdazcbii"/><path class="wvbjrgyyo"/><path class="zlgt8wbrn"/><path class="x9wf25b8r"/><path class="pepb1olke"/><path class="scl0ygb-n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cu-1x1"} {...others} />);
}

export default Component;
