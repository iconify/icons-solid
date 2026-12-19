import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m_uekfbrs.css';
import '../../css/a/a48nj_bvs.css';
import '../../css/e/en_ed3b6e.css';
import '../../css/b/bzlp3_nhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m_uekfbrs"/><path class="a48nj_bvs"/><path class="en_ed3b6e"/><path class="bzlp3_nhf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:windows-outline"} {...others} />);
}

export default Component;
