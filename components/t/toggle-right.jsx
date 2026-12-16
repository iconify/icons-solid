import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/crnds4buo.css';
import '../../css/g/g42bucj9e.css';
import '../../css/f/fqe5em44f.css';
import '../../css/e/enhj7qc2m.css';
import '../../css/u/ux_cjdzld.css';
import '../../css/x/x8i215n4u.css';
import '../../css/b/bw8ue257n.css';
import '../../css/j/jsztzrbys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="crnds4buo wm-k"/><path class="g42bucj9e wm-k"/><path class="fqe5em44f wm-k"/><path class="enhj7qc2m wm-shine"/><path class="ux_cjdzld wm-a"/><path class="wm-s x8i215n4u"/><path class="bw8ue257n wm-s"/><path class="jsztzrbys wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:toggle-right"} {...others} />);
}

export default Component;
