import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/agukv5yhq.css';
import '../../css/n/n6kdhccvk.css';
import '../../css/a/au356acpk.css';
import '../../css/w/wf5ztgbgt.css';
import '../../css/w/w1bid8bku.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="agukv5yhq"/><path class="n6kdhccvk"/><path class="au356acpk"/><path class="wf5ztgbgt"/><path class="w1bid8bku"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:trash-lines"} {...others} />);
}

export default Component;
