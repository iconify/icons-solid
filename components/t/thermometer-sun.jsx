import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/suqt3jbds.css';
import '../../css/n/ngjlkjbxp.css';
import '../../css/f/fhhdn4bzx.css';
import '../../css/o/o8a0mcb2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="suqt3jbds"/><path class="ngjlkjbxp"/><path class="fhhdn4bzx"/><path class="o8a0mcb2x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:thermometer-sun"} {...others} />);
}

export default Component;
