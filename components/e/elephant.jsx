import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gjbmwvbwb.css';
import '../../css/l/lm8xk-s_w.css';
import '../../css/d/d52do84kj.css';
import '../../css/i/i-sl5pbwh.css';
import '../../css/e/ei2i_wbps.css';
import '../../css/s/s6gniqyin.css';
import '../../css/a/a410d1mhr.css';
import '../../css/p/pdeg1gg8y.css';
import '../../css/n/ng8t_9b5y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gjbmwvbwb wm-shadow"/><path class="lm8xk-s_w wm-k"/><path class="d52do84kj wm-k"/><path class="i-sl5pbwh wm-k"/><path class="ei2i_wbps wm-k"/><path class="s6gniqyin wm-k"/><path class="a410d1mhr wm-shine"/><path class="pdeg1gg8y wm-k"/><path class="ng8t_9b5y wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:elephant"} {...others} />);
}

export default Component;
