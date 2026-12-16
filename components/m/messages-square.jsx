import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hnhl0qbgk.css';
import '../../css/z/zej9g8bvz.css';
import '../../css/d/d4gi02b0s.css';
import '../../css/f/f0pboqbze.css';
import '../../css/z/zvsplib-i.css';
import '../../css/n/n6koq9byw.css';
import '../../css/y/y1oa79byc.css';
import '../../css/t/tmfo5kb0l.css';
import '../../css/d/dlrsncb-p.css';
import '../../css/q/qi04nz5pd.css';
import '../../css/v/vv-txrgzl.css';
import '../../css/n/nqenvjh0e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hnhl0qbgk wm-shadow"/><path class="wm-k zej9g8bvz"/><path class="d4gi02b0s wm-k"/><path class="f0pboqbze wm-k"/><path class="wm-k zvsplib-i"/><path class="n6koq9byw wm-k"/><path class="wm-shine y1oa79byc"/><path class="tmfo5kb0l wm-a"/><path class="dlrsncb-p wm-a"/><path class="qi04nz5pd wm-a"/><path class="vv-txrgzl wm-a"/><path class="nqenvjh0e wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:messages-square"} {...others} />);
}

export default Component;
