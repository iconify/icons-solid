import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zd121zbxv.css';
import '../../css/z/zi7jbyu4f.css';
import '../../css/j/jo7at5bmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zd121zbxv"/><path class="zi7jbyu4f"/><path class="jo7at5bmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:login"} {...others} />);
}

export default Component;
