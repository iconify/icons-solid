import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zdd_m4pii.css';
import '../../css/z/zq543t24i.css';
import '../../css/d/djypufbfr.css';
import '../../css/b/be0-fqbat.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zdd_m4pii"/><path class="zq543t24i"/><path class="djypufbfr"/><path class="be0-fqbat"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-down-circle-outline"} {...others} />);
}

export default Component;
