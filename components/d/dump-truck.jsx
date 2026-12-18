import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pfy_2vb2f.css';
import '../../css/u/uyaerccrt.css';
import '../../css/y/yhi1sj4jx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pfy_2vb2f"/><line x1="8.75" x2="15.25" y1="17.5" y2="17.5"/><circle class="uyaerccrt"/><circle class="yhi1sj4jx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dump-truck"} {...others} />);
}

export default Component;
