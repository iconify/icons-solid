import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lulk6vb3l.css';
import '../../css/p/pvwencbet.css';
import '../../css/m/mcsa2d1fp.css';
import '../../css/i/in7l9qbqn.css';
import '../../css/z/zkkh8db1p.css';
import '../../css/f/ff7sslbme.css';
import '../../css/k/ktx6et9my.css';
import '../../css/k/kf9tu7bys.css';
import '../../css/w/wrfqkg2lw.css';
import '../../css/b/b8w1jvblm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lulk6vb3l wm-shadow"/><path class="pvwencbet wm-k"/><path class="mcsa2d1fp wm-k"/><path class="in7l9qbqn wm-k"/><path class="wm-k zkkh8db1p"/><path class="ff7sslbme wm-shine"/><path class="ktx6et9my wm-k"/><path class="kf9tu7bys wm-a"/><path class="wm-a wrfqkg2lw"/><path class="b8w1jvblm wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:folder-sync"} {...others} />);
}

export default Component;
