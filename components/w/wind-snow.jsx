import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xj4krkpwh.css';
import '../../css/i/i44hv6kjt.css';
import '../../css/b/bgm-dbbgc.css';
import '../../css/c/c7h1ko16w.css';
import '../../css/c/cewwupbzu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xj4krkpwh"/><path class="i44hv6kjt"/><path class="bgm-dbbgc"/><path class="c7h1ko16w"/><path class="cewwupbzu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wind-snow"} {...others} />);
}

export default Component;
