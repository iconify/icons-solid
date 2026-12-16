import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/to5b9fbto.css';
import '../../css/d/d89ztkj5t.css';
import '../../css/y/ytpuebc3o.css';
import '../../css/a/acbijeb1v.css';
import '../../css/h/ha6svnbnu.css';
import '../../css/p/p6bxvwb-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="to5b9fbto wm-shadow"/><path class="d89ztkj5t wm-shadow"/><path class="ytpuebc3o"/><path class="acbijeb1v"/><path class="ha6svnbnu"/><path class="p6bxvwb-m wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:git-cherry-pick"} {...others} />);
}

export default Component;
