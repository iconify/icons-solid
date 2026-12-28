import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xq_fx23tf.css';
import '../../css/s/sjt3-1y4v.css';
import '../../css/l/lra7arbiy.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="xq_fx23tf"/><path class="sjt3-1y4v"/><path class="lra7arbiy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:vc-4x3"} {...others} />);
}

export default Component;
