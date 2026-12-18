import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ezhuknb0i.css';
import '../../css/c/ch02wabht.css';
import '../../css/w/w8oc5dxpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ezhuknb0i"/><path class="ch02wabht"/><circle class="w8oc5dxpx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:zebra"} {...others} />);
}

export default Component;
