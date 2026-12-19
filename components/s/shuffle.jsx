import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xwdqa2ffs.css';
import '../../css/b/bo8yq1pne.css';
import '../../css/y/yu88d-klb.css';
import '../../css/f/fm1k_ubpf.css';
import '../../css/f/fpradxb4i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xwdqa2ffs"/><path class="bo8yq1pne"/><path class="yu88d-klb"/><path class="fm1k_ubpf"/><path class="fpradxb4i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shuffle"} {...others} />);
}

export default Component;
