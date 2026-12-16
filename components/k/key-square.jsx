import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ykumliwdy.css';
import '../../css/k/k6ojw0b3k.css';
import '../../css/l/lovjmlbrl.css';
import '../../css/s/s8zygmb6r.css';
import '../../css/v/vlrqudbzm.css';
import '../../css/m/mxit97eps.css';
import '../../css/a/a5n411bwb.css';
import '../../css/f/f1_5b43ry.css';
import '../../css/v/v12snqbwu.css';
import '../../css/v/vx-z9lajr.css';
import '../../css/x/xidvv_biw.css';
import '../../css/v/vtv9iynzo.css';
import '../../css/m/m5kc1jb2w.css';
import '../../css/n/ndeht1bjh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow ykumliwdy"/><path class="k6ojw0b3k wm-k"/><path class="lovjmlbrl wm-k"/><path class="s8zygmb6r wm-k"/><path class="vlrqudbzm wm-k"/><path class="mxit97eps wm-shine"/><path class="a5n411bwb wm-k"/><path class="f1_5b43ry wm-a"/><path class="v12snqbwu wm-a"/><path class="vx-z9lajr wm-a"/><path class="wm-a xidvv_biw"/><path class="vtv9iynzo wm-a"/><path class="m5kc1jb2w wm-a"/><path class="ndeht1bjh wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:key-square"} {...others} />);
}

export default Component;
