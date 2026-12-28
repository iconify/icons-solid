import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/idh2r8bch.css';
import '../../css/g/gr__pvbvk.css';
import '../../css/r/rj2gs_b9l.css';
import '../../css/q/qne7utbil.css';
import '../../css/b/b11qmxbix.css';
import '../../css/t/tx_bsrbhp.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="idh2r8bch"/><path class="gr__pvbvk"/><path class="rj2gs_b9l"/><path class="qne7utbil"/><circle class="b11qmxbix"/><path class="tx_bsrbhp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bi-4x3"} {...others} />);
}

export default Component;
