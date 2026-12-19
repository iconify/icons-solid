import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r9cjmwpnb.css';
import '../../css/a/aduzuqbhm.css';
import '../../css/b/btqvctb1d.css';
import '../../css/u/umftouben.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r9cjmwpnb"/><path class="aduzuqbhm"/><path class="btqvctb1d"/><path class="umftouben"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:atom-outline"} {...others} />);
}

export default Component;
