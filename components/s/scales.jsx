import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g62jhhbza.css';
import '../../css/y/yetexyu5l.css';
import '../../css/u/u4_3wqxch.css';
import '../../css/o/o5bmmua7s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="g62jhhbza"/><path class="yetexyu5l"/><path class="u4_3wqxch"/><path class="o5bmmua7s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:scales"} {...others} />);
}

export default Component;
