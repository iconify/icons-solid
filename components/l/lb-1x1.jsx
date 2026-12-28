import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/k/kz9m5wmxh.css';
import '../../css/s/s9eyf99pd.css';
import '../../css/u/upv6tnb-n.css';
import '../../css/b/b17eq_d9x.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="nv9qcacyl"><path class="kz9m5wmxh"/><path class="s9eyf99pd"/></g><path class="upv6tnb-n"/><path transform="matrix(.9386 0 0 1.04022 -96.6 -3.5)" class="b17eq_d9x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:lb-1x1"} {...others} />);
}

export default Component;
