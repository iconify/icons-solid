import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s19eiptpc.css';
import '../../css/z/ztrcj4_qo.css';
import '../../css/q/qyvf5w1lz.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="s19eiptpc"/><path class="ztrcj4_qo"/><path class="qyvf5w1lz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:keptbox"} {...others} />);
}

export default Component;
