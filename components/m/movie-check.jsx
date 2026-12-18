import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/i/iz8dyqbvm.css';
import '../../css/z/z0l4w5bdh.css';
import '../../css/g/gdnpz_0zb.css';
import '../../css/q/qmnzekebw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jncajpesr"/><path class="iz8dyqbvm"/><path class="z0l4w5bdh"/><path class="gdnpz_0zb"/><path class="qmnzekebw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:movie-check"} {...others} />);
}

export default Component;
