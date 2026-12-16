import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/axqw3ya1i.css';
import '../../css/j/jjfybeb8j.css';
import '../../css/z/zl48cpb1c.css';
import '../../css/d/dg55b96ig.css';
import '../../css/m/mk61vvb9u.css';
import '../../css/k/kcd9yccrt.css';
import '../../css/e/e5gfn2bwe.css';
import '../../css/b/b__py0bka.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="axqw3ya1i"/><path class="jjfybeb8j"/><path class="zl48cpb1c"/><path class="dg55b96ig"/><path class="mk61vvb9u"/><path class="kcd9yccrt"/><path class="e5gfn2bwe"/><path class="b__py0bka"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:octo-fiesta"} {...others} />);
}

export default Component;
