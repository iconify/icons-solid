import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u6nuzh7pb.css';
import '../../css/c/chpfp_bui.css';
import '../../css/q/q1sd-uwao.css';
import '../../css/y/yx31gacqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u6nuzh7pb"/><path class="chpfp_bui"/><path class="q1sd-uwao"/><path class="yx31gacqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scroll"} {...others} />);
}

export default Component;
