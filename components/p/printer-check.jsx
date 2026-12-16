import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wv3dfsbkx.css';
import '../../css/d/dqwyfxbcc.css';
import '../../css/r/r8uvvcc5s.css';
import '../../css/f/fcyw90bdn.css';
import '../../css/q/q2k24db9s.css';
import '../../css/t/tb5crsr4o.css';
import '../../css/r/rykyv3b3a.css';
import '../../css/h/hfrpsrbmr.css';
import '../../css/n/ns2x0rbct.css';
import '../../css/k/kchcgzmup.css';
import '../../css/e/e-rh3hb5g.css';
import '../../css/z/zbpwuym0o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow wv3dfsbkx"/><path class="dqwyfxbcc wm-k"/><path class="r8uvvcc5s wm-k"/><path class="fcyw90bdn wm-k"/><path class="q2k24db9s wm-k"/><path class="tb5crsr4o wm-shine"/><path class="rykyv3b3a wm-a"/><path class="hfrpsrbmr wm-a"/><path class="ns2x0rbct wm-a"/><path class="kchcgzmup wm-a"/><path class="e-rh3hb5g wm-s"/><path class="wm-s zbpwuym0o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:printer-check"} {...others} />);
}

export default Component;
