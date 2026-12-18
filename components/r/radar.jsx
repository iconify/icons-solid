import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xxuwh5b6a.css';
import '../../css/o/oe-v6jb4s.css';
import '../../css/o/obx5k_byp.css';
import '../../css/o/od2rfnbhy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xxuwh5b6a"/><path class="oe-v6jb4s"/><path class="obx5k_byp"/><path class="od2rfnbhy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:radar"} {...others} />);
}

export default Component;
