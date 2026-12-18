import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jk1fcnbdj.css';
import '../../css/a/a10g3w2ja.css';
import '../../css/e/es_pxretz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jk1fcnbdj"/><path class="a10g3w2ja"/><path class="es_pxretz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:paint-roller"} {...others} />);
}

export default Component;
