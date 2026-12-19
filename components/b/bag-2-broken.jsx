import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w80iqq_wf.css';
import '../../css/w/wp152kbxg.css';
import '../../css/b/btuy0tw3a.css';
import '../../css/m/mfs985p3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w80iqq_wf"/><path class="wp152kbxg"/><path class="btuy0tw3a"/><path class="mfs985p3o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-2-broken"} {...others} />);
}

export default Component;
