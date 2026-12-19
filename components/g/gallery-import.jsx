import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/br1-_bbeu.css';
import '../../css/a/anbeooe_n.css';
import '../../css/t/tqiyn17vz.css';
import '../../css/q/q-igh4bfr.css';
import '../../css/c/ca9gzg5fx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="br1-_bbeu"/><path class="anbeooe_n"/><path class="tqiyn17vz"/><path class="q-igh4bfr"/><path class="ca9gzg5fx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-import"} {...others} />);
}

export default Component;
