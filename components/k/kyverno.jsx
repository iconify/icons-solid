import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e2b6mgulf.css';
import '../../css/a/apx9qublv.css';
import '../../css/m/mgc3s0b1v.css';
import '../../css/w/weve-_bzp.css';
import '../../css/d/dfwtvuyfq.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="e2b6mgulf"/><path class="apx9qublv"/><path class="mgc3s0b1v"/><path class="weve-_bzp"/><path class="dfwtvuyfq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:kyverno"} {...others} />);
}

export default Component;
