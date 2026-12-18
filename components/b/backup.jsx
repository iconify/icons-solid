import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yeh3lkbxm.css';
import '../../css/k/kak11ccsf.css';
import '../../css/a/aptyi86hr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yeh3lkbxm"/><path class="kak11ccsf"/><path class="aptyi86hr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:backup"} {...others} />);
}

export default Component;
