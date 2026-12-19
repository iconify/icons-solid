import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/ge0cj4bkm.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lgqnzz1pa.css';
import '../../css/h/hnomd9d6o.css';
import '../../css/p/pczvanbqh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ge0cj4bkm secondary"/><g class="dt0cm9dhy primary"><path class="lgqnzz1pa"/><path class="hnomd9d6o"/><path class="pczvanbqh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:voice-isolation-duo"} {...others} />);
}

export default Component;
