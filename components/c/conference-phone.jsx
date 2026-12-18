import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bi77915ll.css';
import '../../css/e/ejmel3lck.css';
import '../../css/g/gqi_96bmp.css';
import '../../css/n/nyo6ik1_y.css';
import '../../css/y/yur_-rb-i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bi77915ll"/><circle class="ejmel3lck"/><circle class="gqi_96bmp"/><circle class="nyo6ik1_y"/><circle class="yur_-rb-i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:conference-phone"} {...others} />);
}

export default Component;
