import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b85epubpc.css';
import '../../css/w/w6l2tqb3m.css';
import '../../css/k/kdn1bv0pe.css';
import '../../css/z/z9s71613p.css';
import '../../css/r/ro4ygg6ih.css';
import '../../css/b/bk9nm7b-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b85epubpc"/><path class="w6l2tqb3m"/><path class="kdn1bv0pe"/><path class="z9s71613p"/><path class="ro4ygg6ih"/><path class="bk9nm7b-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-pull-request-closed"} {...others} />);
}

export default Component;
