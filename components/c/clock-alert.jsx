import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zmlhpbb4w.css';
import '../../css/a/a5y6-yh5c.css';
import '../../css/t/tfs7l7uuy.css';
import '../../css/t/tf_vg1vqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zmlhpbb4w"/><path class="a5y6-yh5c"/><path class="tfs7l7uuy"/><path class="tf_vg1vqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clock-alert"} {...others} />);
}

export default Component;
