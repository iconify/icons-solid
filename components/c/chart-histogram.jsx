import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5ik0hq5a.css';
import '../../css/p/pppeto2rb.css';
import '../../css/e/ea-3k44_t.css';
import '../../css/a/aor49cx5r.css';
import '../../css/x/xgxjeubgq.css';
import '../../css/q/q230259kj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l5ik0hq5a wm-k"/><path class="pppeto2rb wm-k"/><path class="ea-3k44_t wm-k"/><path class="aor49cx5r wm-k"/><path class="wm-k xgxjeubgq"/><path class="q230259kj wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:chart-histogram"} {...others} />);
}

export default Component;
