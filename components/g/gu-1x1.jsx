import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mzr8tczkb.css';
import '../../css/o/o2iz69bmg.css';
import '../../css/b/b0vr9jb-v.css';
import '../../css/w/ww5kjcpvz.css';
import '../../css/n/npz-8nbbu.css';
import '../../css/n/n7ir0zbft.css';
import '../../css/j/j3d6-sbfq.css';
import '../../css/c/cv-u9m4vx.css';
import '../../css/t/t7byo7bup.css';
import '../../css/j/j53dv6brg.css';
import '../../css/y/yberjbvfn.css';
import '../../css/j/jj8zfrbap.css';
import '../../css/n/nic58ttvq.css';
import '../../css/e/emuoixtwf.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="mzr8tczkb"/><path class="o2iz69bmg"/><path class="b0vr9jb-v"/><path class="ww5kjcpvz"/><path class="npz-8nbbu"/><path class="n7ir0zbft"/><path class="j3d6-sbfq"/><path class="cv-u9m4vx"/><path class="t7byo7bup"/><path class="j53dv6brg"/><path class="yberjbvfn"/><path class="jj8zfrbap"/><path class="nic58ttvq"/><path class="emuoixtwf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gu-1x1"} {...others} />);
}

export default Component;
