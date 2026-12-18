import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn5nmabvp.css';
import '../../css/i/i5kkucywz.css';
import '../../css/r/r3p7r4dou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zn5nmabvp"/><path class="i5kkucywz"/><circle class="r3p7r4dou"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mini-pc"} {...others} />);
}

export default Component;
