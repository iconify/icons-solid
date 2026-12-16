import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lpjircr4c.css';
import '../../css/q/q-wxngjrv.css';
import '../../css/z/zvpilgbbk.css';
import '../../css/k/kdpwx8brv.css';
import '../../css/p/phm75ly5d.css';
import '../../css/u/u_8qqmbzl.css';
import '../../css/a/ab4bf8fnn.css';
import '../../css/y/ygs164b0t.css';
import '../../css/g/g5rc_8b5i.css';
import '../../css/p/p3e6wmbex.css';
import '../../css/q/qq14smogi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lpjircr4c wm-shadow"/><path class="q-wxngjrv wm-k"/><path class="wm-k zvpilgbbk"/><path class="kdpwx8brv wm-k"/><path class="phm75ly5d wm-k"/><path class="u_8qqmbzl wm-k"/><path class="ab4bf8fnn wm-shine"/><path class="wm-a ygs164b0t"/><path class="g5rc_8b5i wm-a"/><path class="p3e6wmbex wm-s"/><path class="qq14smogi wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:monitor-check"} {...others} />);
}

export default Component;
