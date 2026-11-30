import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sx7k8gb-i.css';
import '../../css/c/cxiajc-ys.css';
import '../../css/t/tc83qob7q.css';
import '../../css/m/mauhgjbeb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sx7k8gb-i"/><path class="cxiajc-ys"/><path class="tc83qob7q"/><path class="mauhgjbeb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-branch-minus"} {...others} />);
}

export default Component;
