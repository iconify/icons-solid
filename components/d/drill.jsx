import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z-7jdxb-g.css';
import '../../css/j/jnm9oacau.css';
import '../../css/r/r8in6zbgl.css';
import '../../css/u/uygp2dp6i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="z-7jdxb-g"/><path class="jnm9oacau"/><line x1="3" x2="5" y1="7.25" y2="7.25"/><path class="r8in6zbgl"/><rect class="uygp2dp6i"/><line x1="14.5" x2="17.5" y1="7.25" y2="7.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drill"} {...others} />);
}

export default Component;
