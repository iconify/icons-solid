import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j47t9ib-f.css';
import '../../css/s/s17u6ybms.css';
import '../../css/m/mw7zk92ud.css';
import '../../css/m/mh2t97abz.css';
import '../../css/w/wg0tkybpz.css';
import '../../css/o/o9s_l6bgo.css';
import '../../css/f/f1hnjicbe.css';
import '../../css/b/b0813jbuv.css';
import '../../css/u/um78y0bex.css';
import '../../css/r/rdua12iwq.css';
import '../../css/j/j7hkvj2ss.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j47t9ib-f wm-shadow"/><path class="s17u6ybms wm-k"/><path class="mw7zk92ud wm-k"/><path class="mh2t97abz wm-k"/><path class="wg0tkybpz wm-k"/><path class="o9s_l6bgo wm-k"/><path class="f1hnjicbe wm-shine"/><path class="b0813jbuv wm-k"/><path class="um78y0bex wm-k"/><path class="rdua12iwq wm-k"/><path class="j7hkvj2ss wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:file-key"} {...others} />);
}

export default Component;
