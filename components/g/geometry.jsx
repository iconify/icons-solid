import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wutr2d8zx.css';
import '../../css/e/euy4dlb2u.css';
import '../../css/z/z9l0qbgpj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wutr2d8zx"/><circle class="euy4dlb2u"/><rect class="z9l0qbgpj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:geometry"} {...others} />);
}

export default Component;
