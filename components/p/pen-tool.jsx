import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/negw_kpaa.css';
import '../../css/k/kb-w_87ap.css';
import '../../css/w/w117-7bzd.css';
import '../../css/z/zac90xbpj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="negw_kpaa"/><path class="kb-w_87ap"/><path class="w117-7bzd"/><path class="zac90xbpj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pen-tool"} {...others} />);
}

export default Component;
