import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/agukv5yhq.css';
import '../../css/w/wf5ztgbgt.css';
import '../../css/w/w1bid8bku.css';
import '../../css/e/e0slkn2eh.css';
import '../../css/x/xwoi_t28f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="agukv5yhq"/><path class="wf5ztgbgt"/><path class="w1bid8bku"/><path class="e0slkn2eh"/><path class="xwoi_t28f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:trash-add"} {...others} />);
}

export default Component;
