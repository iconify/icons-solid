import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tpppqdbwh.css';
import '../../css/r/r84hw1bec.css';
import '../../css/u/ugu-bybzi.css';
import '../../css/a/a4iyx9dva.css';
import '../../css/s/s9k87tbtn.css';
import '../../css/v/vq4a-b_br.css';
import '../../css/d/dd_0m9bei.css';
import '../../css/n/nxzhq-ttm.css';
import '../../css/s/sfao80i-z.css';
import '../../css/h/hrrd8ob0b.css';
import '../../css/f/f6guufayb.css';
import '../../css/v/v0e4-smcr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tpppqdbwh wm-shadow"/><path class="r84hw1bec wm-k"/><path class="ugu-bybzi wm-k"/><path class="a4iyx9dva wm-k"/><path class="s9k87tbtn wm-k"/><path class="vq4a-b_br wm-shine"/><path class="dd_0m9bei wm-k"/><path class="nxzhq-ttm wm-a"/><path class="sfao80i-z wm-a"/><path class="hrrd8ob0b wm-a"/><path class="f6guufayb wm-a"/><path class="v0e4-smcr wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:message-circle-warning"} {...others} />);
}

export default Component;
