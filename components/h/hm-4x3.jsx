import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tk6pn2brg.css';
import '../../css/k/k_cydbosl.css';
import '../../css/x/xepjmkbux.css';
import '../../css/r/rohv827mh.css';
import '../../css/l/lxzzjdbuq.css';
import '../../css/a/aod_1-bwr.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="tk6pn2brg"/><path class="k_cydbosl"/><path class="xepjmkbux"/><path class="rohv827mh"/><path class="lxzzjdbuq"/><path class="aod_1-bwr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:hm-4x3"} {...others} />);
}

export default Component;
