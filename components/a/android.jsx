import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cmuwg6bkw.css';
import '../../css/e/eybl2cx7q.css';
import '../../css/n/nu7mq_buk.css';
import '../../css/z/zo7m75kiz.css';
import '../../css/k/k3hq5oa7y.css';
import '../../css/x/x0x8nsi_e.css';
import '../../css/v/v5nv6mr3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="cmuwg6bkw"/><path class="eybl2cx7q"/><path class="nu7mq_buk"/><path class="zo7m75kiz"/><path class="k3hq5oa7y"/><path class="x0x8nsi_e"/><path class="v5nv6mr3a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:android"} {...others} />);
}

export default Component;
