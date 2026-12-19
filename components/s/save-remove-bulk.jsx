import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mnj6fqbmh.css';
import '../../css/c/cmf_8kuen.css';
import '../../css/q/q6yonubkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mnj6fqbmh"/><path class="cmf_8kuen"/><path class="q6yonubkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-remove-bulk"} {...others} />);
}

export default Component;
