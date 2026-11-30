import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jzx5cs8ie.css';
import '../../css/n/n9y4-qbld.css';
import '../../css/d/d1e0zi2-e.css';
import '../../css/a/a1xqah9ov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jzx5cs8ie"/><path class="n9y4-qbld"/><path class="d1e0zi2-e"/><path class="a1xqah9ov"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:credit-card-plus"} {...others} />);
}

export default Component;
