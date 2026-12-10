import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/knqt3co0x.css';
import '../../css/o/optj-hbwm.css';
import '../../css/p/pgr75pb6w.css';
import '../../css/d/dteo6xpdz.css';
import '../../css/z/zpblc-bfn.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="knqt3co0x"/><path class="optj-hbwm"/><path class="pgr75pb6w"/><circle class="dteo6xpdz"/><path class="zpblc-bfn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:kp-1x1"} {...others} />);
}

export default Component;
